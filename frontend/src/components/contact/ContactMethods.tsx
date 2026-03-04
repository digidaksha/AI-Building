
import { Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ContactMethod {
  icon: JSX.Element;
  title: string;
  details: string;
  link: string;
}

const ContactMethods = () => {
  const contactMethods: ContactMethod[] = [
    {
      icon: <Mail className="h-8 w-8 text-action" />,
      title: "Email Us",
      details: "info@digidaksha.com",
      link: "mailto:info@digidaksha.com"
    },
    {
      icon: <Phone className="h-8 w-8 text-action" />,
      title: "Call Us",
      details: "+91-8019612797",
      link: "tel:+918019612797"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
      {contactMethods.map((method, index) => (
        <a 
          key={index}
          href={method.link}
          className="bg-clean p-8 rounded-lg text-center transition-all duration-300 hover:shadow-lg"
        >
          <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-innovation/20 flex items-center justify-center">
            {method.icon}
          </div>
          <h3 className="text-xl font-bebas mb-2">{method.title}</h3>
          <p className="text-gray-600">{method.details}</p>
        </a>
      ))}
    </div>
  );
};

export default ContactMethods;
