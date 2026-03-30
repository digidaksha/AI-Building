export interface FormData {
  [key: string]: string | number | boolean;
}

const getApiUrl = () => {
  // Check for Vite environment variables first, then fallback to React
  if (typeof import.meta !== 'undefined' && import.meta.env) {
    return import.meta.env.VITE_BACKEND_URL || import.meta.env.REACT_APP_BACKEND_URL || '';
  }
  // Fallback for other environments
  if (typeof process !== 'undefined' && process.env) {
    return process.env.REACT_APP_BACKEND_URL || '';
  }
  return '';
};

const API_URL = getApiUrl();

export const submitFormData = async (
  formName: string, 
  data: FormData, 
  emailTo: string = 'info@digidaksha.com'
): Promise<{ success: boolean; message: string }> => {
  try {
    const response = await fetch(`${API_URL}/api/form-submission`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        form_name: formName,
        data: data,
        email_to: emailTo
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Form submission failed:', errorData);
      return {
        success: false,
        message: errorData.detail || 'Error submitting form. Please try again.'
      };
    }

    const result = await response.json();
    return {
      success: result.success,
      message: result.message
    };
  } catch (error) {
    console.error('Form submission error:', error);
    return {
      success: false,
      message: 'There was a problem submitting your form. Please try again later.'
    };
  }
};

export const subscribeNewsletter = async (
  email: string
): Promise<{ success: boolean; message: string }> => {
  try {
    const response = await fetch(`${API_URL}/api/newsletter-subscribe`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        success: false,
        message: errorData.detail || 'Error subscribing. Please try again.'
      };
    }

    const result = await response.json();
    return {
      success: result.success,
      message: result.message
    };
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    return {
      success: false,
      message: 'There was a problem with your subscription. Please try again later.'
    };
  }
};

// Export form data as CSV
export const exportFormDataAsCSV = (data: FormData[], filename: string = 'form-data.csv'): void => {
  if (!data || data.length === 0) {
    console.error('No data to export');
    return;
  }

  const headers = Object.keys(data[0]);
  
  const csvContent = [
    headers.join(','),
    ...data.map(row => {
      return headers.map(header => {
        const value = row[header]?.toString() || '';
        return value.includes(',') ? `"${value}"` : value;
      }).join(',');
    })
  ].join('\n');
  
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
