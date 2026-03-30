from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import asyncio
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Dict, Any, Optional
import uuid
from datetime import datetime, timezone
import resend

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Resend configuration
resend.api_key = os.environ.get('RESEND_API_KEY', '')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
RECIPIENT_EMAIL = os.environ.get('RECIPIENT_EMAIL', 'info@digidaksha.com')

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

class FormSubmission(BaseModel):
    form_name: str
    data: Dict[str, Any]
    email_to: Optional[str] = None

class FormSubmissionResponse(BaseModel):
    success: bool
    message: str
    submission_id: Optional[str] = None

class NewsletterSubscription(BaseModel):
    email: EmailStr

# Helper function to generate email HTML
def generate_email_html(form_name: str, data: Dict[str, Any]) -> str:
    rows = ""
    for key, value in data.items():
        formatted_key = key.replace('_', ' ').replace('-', ' ').title()
        rows += f"""
        <tr>
            <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; font-weight: 600; color: #374151; width: 30%;">{formatted_key}</td>
            <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; color: #4b5563;">{value}</td>
        </tr>
        """
    
    return f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: #ffffff; margin: 0; font-size: 24px;">New {form_name.replace('-', ' ').replace('_', ' ').title()} Submission</h1>
        </div>
        
        <div style="background: #ffffff; padding: 30px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 10px 10px;">
            <p style="color: #4b5563; margin-bottom: 20px;">You have received a new form submission from the DigiDaksha website:</p>
            
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                {rows}
            </table>
            
            <p style="color: #6b7280; font-size: 14px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
                This email was sent from the DigiDaksha website contact form.
            </p>
        </div>
        
        <div style="text-align: center; padding: 20px; color: #6b7280; font-size: 12px;">
            <p>&copy; {datetime.now().year} DigiDaksha. All rights reserved.</p>
        </div>
    </body>
    </html>
    """

# Routes
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

@api_router.post("/form-submission", response_model=FormSubmissionResponse)
async def submit_form(submission: FormSubmission):
    """Handle form submissions with email notification via Resend"""
    try:
        # Generate submission ID
        submission_id = str(uuid.uuid4())
        
        # Store in MongoDB
        doc = {
            "id": submission_id,
            "form_name": submission.form_name,
            "submission_data": submission.data,
            "email_to": submission.email_to or RECIPIENT_EMAIL,
            "created_at": datetime.now(timezone.utc).isoformat()
        }
        
        await db.form_submissions.insert_one(doc)
        logger.info(f"Form submission stored: {submission_id}")
        
        # Send email notification via Resend
        recipient = submission.email_to or RECIPIENT_EMAIL
        html_content = generate_email_html(submission.form_name, submission.data)
        
        # Get name/email from form data for subject
        submitter_name = submission.data.get('name', 'Someone')
        form_title = submission.form_name.replace('-', ' ').replace('_', ' ').title()
        
        params = {
            "from": SENDER_EMAIL,
            "to": [recipient],
            "subject": f"New {form_title} from {submitter_name} - DigiDaksha",
            "html": html_content
        }
        
        # Check if Resend API key is configured
        if resend.api_key:
            try:
                email_result = await asyncio.to_thread(resend.Emails.send, params)
                logger.info(f"Email sent successfully: {email_result.get('id', 'unknown')}")
                return FormSubmissionResponse(
                    success=True,
                    message="Form submitted successfully. We will contact you shortly.",
                    submission_id=submission_id
                )
            except Exception as email_error:
                logger.error(f"Email sending failed: {str(email_error)}")
                # Form was stored, just email failed
                return FormSubmissionResponse(
                    success=True,
                    message="Form submitted successfully, but email notification could not be sent. Our team will still process your submission.",
                    submission_id=submission_id
                )
        else:
            logger.warning("Resend API key not configured, skipping email")
            return FormSubmissionResponse(
                success=True,
                message="Form submitted successfully. We will contact you shortly.",
                submission_id=submission_id
            )
            
    except Exception as e:
        logger.error(f"Form submission error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error processing form submission: {str(e)}")

@api_router.post("/newsletter-subscribe", response_model=FormSubmissionResponse)
async def subscribe_newsletter(subscription: NewsletterSubscription):
    """Handle newsletter subscriptions"""
    try:
        subscription_id = str(uuid.uuid4())
        
        # Check if already subscribed
        existing = await db.newsletter_subscribers.find_one(
            {"email": subscription.email},
            {"_id": 0}
        )
        
        if existing:
            return FormSubmissionResponse(
                success=True,
                message="You're already subscribed to our newsletter!",
                submission_id=existing.get('id')
            )
        
        # Store subscription
        doc = {
            "id": subscription_id,
            "email": subscription.email,
            "subscribed_at": datetime.now(timezone.utc).isoformat(),
            "active": True
        }
        
        await db.newsletter_subscribers.insert_one(doc)
        logger.info(f"Newsletter subscription: {subscription.email}")
        
        return FormSubmissionResponse(
            success=True,
            message="You've been subscribed to our newsletter!",
            submission_id=subscription_id
        )
        
    except Exception as e:
        logger.error(f"Newsletter subscription error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error processing subscription: {str(e)}")

@api_router.get("/form-submissions")
async def get_form_submissions(form_name: Optional[str] = None):
    """Get form submissions (admin endpoint)"""
    query = {}
    if form_name:
        query["form_name"] = form_name
    
    submissions = await db.form_submissions.find(query, {"_id": 0}).to_list(1000)
    return {"submissions": submissions, "count": len(submissions)}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
