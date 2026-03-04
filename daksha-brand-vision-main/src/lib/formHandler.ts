
import { supabase } from '@/integrations/supabase/client';

export interface FormData {
  [key: string]: string | number | boolean;
}

export const submitFormData = async (
  formName: string, 
  data: FormData, 
  emailTo: string = 'info@digidaksha.com'
): Promise<{ success: boolean; message: string }> => {
  try {
    // Insert form submission to Supabase
    const { error: insertError } = await supabase
      .from('form_submission')
      .insert({
        form_name: formName,
        submission_data: data,
        email_to: emailTo,
        created_at: new Date().toISOString()
      });

    if (insertError) {
      console.error('Supabase insert error:', insertError);
      return {
        success: false,
        message: 'Error storing form submission. Please try again.'
      };
    }

    // Trigger email notification edge function
    const { data: functionData, error: functionError } = await supabase.functions.invoke('send-form-notification', {
      body: JSON.stringify({ formName, data, emailTo })
    });

    if (functionError) {
      console.error('Email notification error:', functionError);
      return {
        success: true,
        message: 'Form submitted successfully, but we could not send an email notification. Our team will still process your submission.'
      };
    }

    if (functionData && !functionData.success) {
      console.error('Email service response error:', functionData);
      return {
        success: true,
        message: 'Form submitted successfully, but there was an issue with email notification.'
      };
    }

    return {
      success: true,
      message: 'Form submitted successfully. We will contact you shortly.'
    };
  } catch (error) {
    console.error('Form submission error:', error);
    return {
      success: false,
      message: 'There was a problem submitting your form. Please try again later.'
    };
  }
};

// Export form data as CSV
export const exportFormDataAsCSV = (data: FormData[], filename: string = 'form-data.csv'): void => {
  if (!data || data.length === 0) {
    console.error('No data to export');
    return;
  }

  // Create header row from the first object's keys
  const headers = Object.keys(data[0]);
  
  // Create CSV content
  const csvContent = [
    // Header row
    headers.join(','),
    // Data rows
    ...data.map(row => {
      return headers.map(header => {
        // Handle values with commas by wrapping in quotes
        const value = row[header]?.toString() || '';
        return value.includes(',') ? `"${value}"` : value;
      }).join(',');
    })
  ].join('\n');
  
  // Create and trigger download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  // Create a URL for the blob
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  
  // Add to document, trigger download, and clean up
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
