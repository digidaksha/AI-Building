
import { CheckCircle2 } from 'lucide-react';

const benefits = [
  "Free 60-minute brand audit session with our experts",
  "Personalized brand assessment report",
  "Actionable recommendations for immediate improvements",
  "Priority access to our services with special founder rates",
  "Exclusive brand resources and templates"
];

const BenefitsList = () => {
  return (
    <div>
      <h3 className="text-3xl font-bebas mb-6">What You'll Receive</h3>
      <ul className="space-y-4">
        {benefits.map((benefit, index) => (
          <li key={index} className="flex">
            <CheckCircle2 className="text-action mr-3 flex-shrink-0 mt-1" size={20} />
            <span>{benefit}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BenefitsList;
