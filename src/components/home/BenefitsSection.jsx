
import {
  Leaf,
  PackageCheck,
  Truck,
  Sprout,
} from 'lucide-react';

import './BenefitsSection.css';

const benefits = [
  {
    id: 1,
    icon: Leaf,
    title: 'Thoughtfully Selected',
    description: 'Beautiful greenery for every kind of space.',
  },
  {
    id: 2,
    icon: PackageCheck,
    title: 'Carefully Packed',
    description: 'Packaging designed with plants in mind.',
  },
  {
    id: 3,
    icon: Truck,
    title: 'Doorstep Delivery',
    description: 'A convenient shopping experience from home.',
  },
  {
    id: 4,
    icon: Sprout,
    title: 'Grow With Confidence',
    description: 'Helpful guidance for your plant journey.',
  },
];

function BenefitsSection() {
  return (
    <section
      className="benefits-section"
      aria-label="The Bloomora shopping experience"
    >
      <div className="container">
        <div className="benefits-grid">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.id}
                className="benefit-item"
              >
                <div className="benefit-icon">
                  <Icon
                    size={27}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                <div className="benefit-content">
                  <h3>{benefit.title}</h3>

                  <p>{benefit.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default BenefitsSection;
