import React from 'react';

export const FeaturesList: React.FC = () => {
  const features = [
    "Resort-Style Pool",
    "Landscaped Gardens",
    "Private Parking or Garage",
    "Floor-to-Ceiling Windows",
    "Panoramic Sea or Mountain Views",
    "Smart-Home Technology",
    "Prime Marbella Location",
    "Optional Rooftop Solarium"
  ];

  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="container mx-auto px-6 flex flex-col md:flex-row gap-8 md:gap-12 items-start md:items-center">
        <div className="w-full md:w-1/3">
          <h3 className="font-serif text-3xl md:text-4xl text-gray-900 mb-4">Property Features:</h3>
          <div className="w-16 h-1 bg-luxury-orange"></div>
        </div>
        
        <div className="w-full md:w-2/3">
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
            {features.map((feature, idx) => (
              <li key={idx} className="flex items-center gap-3 text-gray-700 font-sans font-light text-base md:text-lg">
                <span className="w-2 h-2 rounded-full bg-luxury-orange shrink-0"></span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};