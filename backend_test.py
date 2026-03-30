import requests
import sys
import json
from datetime import datetime

class BackendAPITester:
    def __init__(self, base_url="https://source-view-2.preview.emergentagent.com"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers, timeout=10)

            success = response.status_code == expected_status
            
            result = {
                'test_name': name,
                'endpoint': endpoint,
                'method': method,
                'expected_status': expected_status,
                'actual_status': response.status_code,
                'success': success,
                'response_time': response.elapsed.total_seconds(),
                'timestamp': datetime.now().isoformat()
            }
            
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    result['response_data'] = response_data
                    print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
                except:
                    result['response_data'] = response.text[:200]
                    print(f"   Response: {response.text[:200]}...")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    error_data = response.json()
                    result['error_data'] = error_data
                    print(f"   Error: {json.dumps(error_data, indent=2)}")
                except:
                    result['error_data'] = response.text
                    print(f"   Error: {response.text}")

            self.test_results.append(result)
            return success, response.json() if response.headers.get('content-type', '').startswith('application/json') else response.text

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            result = {
                'test_name': name,
                'endpoint': endpoint,
                'method': method,
                'expected_status': expected_status,
                'actual_status': 'ERROR',
                'success': False,
                'error': str(e),
                'timestamp': datetime.now().isoformat()
            }
            self.test_results.append(result)
            return False, {}

    def test_basic_endpoints(self):
        """Test basic API endpoints"""
        print("\n" + "="*50)
        print("TESTING BASIC ENDPOINTS")
        print("="*50)
        
        # Test root endpoint
        self.run_test("Root API Endpoint", "GET", "api/", 200)
        
        # Test status endpoints
        self.run_test("Get Status Checks", "GET", "api/status", 200)

    def test_form_submission(self):
        """Test form submission functionality"""
        print("\n" + "="*50)
        print("TESTING FORM SUBMISSION")
        print("="*50)
        
        # Test form submission with valid data
        form_data = {
            "form_name": "brand-audit",
            "data": {
                "name": "Test User",
                "email": "test@example.com",
                "company": "Test Company",
                "message": "This is a test submission"
            },
            "email_to": "info@digidaksha.com"
        }
        
        success, response = self.run_test(
            "Form Submission - Valid Data",
            "POST",
            "api/form-submission",
            200,
            data=form_data
        )
        
        if success and isinstance(response, dict):
            submission_id = response.get('submission_id')
            if submission_id:
                print(f"   Submission ID: {submission_id}")
        
        # Test form submission with missing data
        invalid_form_data = {
            "form_name": "contact",
            "data": {}
        }
        
        self.run_test(
            "Form Submission - Empty Data",
            "POST",
            "api/form-submission",
            200,  # Should still work but might have different response
            data=invalid_form_data
        )

    def test_newsletter_subscription(self):
        """Test newsletter subscription functionality"""
        print("\n" + "="*50)
        print("TESTING NEWSLETTER SUBSCRIPTION")
        print("="*50)
        
        # Test valid email subscription
        subscription_data = {
            "email": f"test_{datetime.now().strftime('%H%M%S')}@example.com"
        }
        
        success, response = self.run_test(
            "Newsletter Subscription - Valid Email",
            "POST",
            "api/newsletter-subscribe",
            200,
            data=subscription_data
        )
        
        # Test duplicate subscription
        self.run_test(
            "Newsletter Subscription - Duplicate Email",
            "POST",
            "api/newsletter-subscribe",
            200,
            data=subscription_data
        )
        
        # Test invalid email format
        invalid_subscription_data = {
            "email": "invalid-email"
        }
        
        self.run_test(
            "Newsletter Subscription - Invalid Email",
            "POST",
            "api/newsletter-subscribe",
            422,  # Validation error expected
            data=invalid_subscription_data
        )

    def test_form_submissions_retrieval(self):
        """Test form submissions retrieval"""
        print("\n" + "="*50)
        print("TESTING FORM SUBMISSIONS RETRIEVAL")
        print("="*50)
        
        # Test getting all form submissions
        self.run_test(
            "Get All Form Submissions",
            "GET",
            "api/form-submissions",
            200
        )
        
        # Test getting form submissions by form name
        self.run_test(
            "Get Form Submissions by Name",
            "GET",
            "api/form-submissions?form_name=brand-audit",
            200
        )

    def print_summary(self):
        """Print test summary"""
        print("\n" + "="*50)
        print("TEST SUMMARY")
        print("="*50)
        print(f"Tests run: {self.tests_run}")
        print(f"Tests passed: {self.tests_passed}")
        print(f"Tests failed: {self.tests_run - self.tests_passed}")
        print(f"Success rate: {(self.tests_passed/self.tests_run)*100:.1f}%")
        
        if self.tests_run - self.tests_passed > 0:
            print("\nFailed tests:")
            for result in self.test_results:
                if not result['success']:
                    print(f"  - {result['test_name']}: {result.get('error', 'Status mismatch')}")
        
        return self.tests_passed == self.tests_run

def main():
    print("Starting Backend API Testing...")
    print(f"Testing against: https://source-view-2.preview.emergentagent.com")
    
    tester = BackendAPITester()
    
    # Run all tests
    tester.test_basic_endpoints()
    tester.test_form_submission()
    tester.test_newsletter_subscription()
    tester.test_form_submissions_retrieval()
    
    # Print summary
    all_passed = tester.print_summary()
    
    # Save results to file
    with open('/app/backend_test_results.json', 'w') as f:
        json.dump({
            'summary': {
                'tests_run': tester.tests_run,
                'tests_passed': tester.tests_passed,
                'success_rate': (tester.tests_passed/tester.tests_run)*100 if tester.tests_run > 0 else 0,
                'timestamp': datetime.now().isoformat()
            },
            'results': tester.test_results
        }, f, indent=2)
    
    print(f"\nDetailed results saved to: /app/backend_test_results.json")
    
    return 0 if all_passed else 1

if __name__ == "__main__":
    sys.exit(main())