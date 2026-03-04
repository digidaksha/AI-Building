
// Follow this setup guide to integrate the Deno runtime successfully: https://deno.land/manual/getting_started/setup_your_environment
// To use this code in Supabase Edge Functions, make sure to toggle on "Deno Edge Runtime" in your function settings.

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { formName, data, emailTo } = await req.json();
    
    // Verify Resend API key exists
    const resendApiKey = Deno.env.get('RESEND_API_KEY');
    if (!resendApiKey) {
      console.error('RESEND_API_KEY environment variable is not set');
      return new Response(
        JSON.stringify({
          success: false,
          message: 'Email configuration error: Missing API key',
        }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 500,
        }
      );
    }

    // Create email subject line based on form type
    let emailSubject = `New ${formName} Form Submission`;
    if (formName === 'scholarship_application') {
      emailSubject = 'New Brand Reboot Scholarship Application';
    }

    // Create email content based on form data
    const emailContent = Object.entries(data)
      .map(([key, value]) => `${key}: ${value}`)
      .join('\n');

    const emailBody = `
      New Form Submission from ${formName}:
      
      ${emailContent}
      
      Time: ${new Date().toLocaleString()}
    `;

    console.log('Sending email to:', emailTo);
    console.log('Email subject:', emailSubject);
    console.log('Email body:', emailBody);

    // Send email using Resend with default onboarding domain
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'onboarding@resend.dev', // Using Resend's default domain instead of custom domain
        to: emailTo,
        subject: emailSubject,
        text: emailBody,
      }),
    });

    const responseData = await response.json();
    
    if (!response.ok) {
      console.error('Resend API error:', responseData);
      return new Response(
        JSON.stringify({
          success: false,
          message: 'Failed to send email: ' + (responseData.message || 'Unknown error'),
          details: responseData
        }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 400,
        }
      );
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Email notification sent successfully',
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      },
    );
  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({
        success: false,
        message: error.message || 'Unknown error occurred',
        stack: error.stack
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      },
    );
  }
});
