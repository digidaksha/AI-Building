
const EligibilityCriteria = () => {
  return (
    <div className="bg-clean rounded-lg p-8">
      <h3 className="text-2xl font-bebas mb-4">Who Should Apply</h3>
      <p className="mb-6">This scholarship is designed for:</p>
      <ul className="space-y-3">
        <li className="flex items-start">
          <span className="w-6 h-6 rounded-full bg-action text-white flex items-center justify-center mr-3 flex-shrink-0 mt-1">1</span>
          <span>Founders with established businesses (1+ years)</span>
        </li>
        <li className="flex items-start">
          <span className="w-6 h-6 rounded-full bg-action text-white flex items-center justify-center mr-3 flex-shrink-0 mt-1">2</span>
          <span>Companies ready for significant growth or repositioning</span>
        </li>
        <li className="flex items-start">
          <span className="w-6 h-6 rounded-full bg-action text-white flex items-center justify-center mr-3 flex-shrink-0 mt-1">3</span>
          <span>Businesses struggling with brand consistency or messaging</span>
        </li>
        <li className="flex items-start">
          <span className="w-6 h-6 rounded-full bg-action text-white flex items-center justify-center mr-3 flex-shrink-0 mt-1">4</span>
          <span>Founders committed to implementing strategic recommendations</span>
        </li>
      </ul>
    </div>
  );
};

export default EligibilityCriteria;
