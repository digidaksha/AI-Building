
import React, { useEffect } from 'react';

interface CalendlyEmbedProps {
  url: string;
  className?: string;
  height?: string;
}

const CalendlyEmbed: React.FC<CalendlyEmbedProps> = ({ 
  url, 
  className = 'w-full min-h-[650px]',
  height = '650px'
}) => {
  useEffect(() => {
    // Load Calendly script
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup script when component unmounts
      document.body.removeChild(script);
    };
  }, []);

  if (!url) {
    return null;
  }

  return (
    <div className={className}>
      <div 
        className="calendly-inline-widget" 
        data-url={url}
        style={{ minWidth: '320px', height }}
      ></div>
    </div>
  );
};

export default CalendlyEmbed;
