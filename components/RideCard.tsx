
import React from 'react';
import type { RideOption } from '../types';
import { BoltIcon, InDriverIcon, RidaIcon, UberIcon, TimeIcon, TagIcon, StarIcon } from './icons';

interface RideCardProps {
  rideOption: RideOption;
  isCheapest: boolean;
}

const serviceIcons: { [key: string]: React.FC<{className?: string}> } = {
  'Uber': UberIcon,
  'Bolt': BoltIcon,
  'InDriver': InDriverIcon,
  'Rida': RidaIcon,
};

export const RideCard: React.FC<RideCardProps> = ({ rideOption, isCheapest }) => {
  const { serviceName, price, duration, carType } = rideOption;
  const ServiceIcon = serviceIcons[serviceName] || UberIcon;

  const formattedPrice = new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
  }).format(price);

  return (
    <div className={`
      bg-brand-surface p-4 rounded-lg shadow-lg border-2 transition-all duration-300
      ${isCheapest ? 'border-brand-primary transform scale-105 shadow-2xl' : 'border-transparent'}
      flex flex-col sm:flex-row items-center gap-4 relative overflow-hidden
    `}>
      {isCheapest && (
        <div className="absolute -top-8 -right-8 bg-brand-primary text-brand-dark p-4 rounded-full w-24 h-24 flex items-end justify-start">
           <StarIcon className="w-6 h-6 transform -translate-x-2 translate-y-2"/>
        </div>
      )}

      <div className="flex-shrink-0 bg-brand-dark p-3 rounded-lg">
        <ServiceIcon className="w-10 h-10" />
      </div>

      <div className="flex-1 text-center sm:text-left">
        <h3 className="text-xl font-bold">{serviceName}</h3>
        <div className="flex items-center justify-center sm:justify-start gap-4 text-brand-secondary text-sm mt-1">
          <div className="flex items-center gap-1">
            <TimeIcon className="w-4 h-4" />
            <span>{duration} min</span>
          </div>
          <div className="flex items-center gap-1">
            <TagIcon className="w-4 h-4" />
            <span>{carType}</span>
          </div>
        </div>
      </div>

      <div className="text-2xl font-extrabold text-brand-primary z-10 text-center sm:text-right">
        {formattedPrice}
      </div>
    </div>
  );
};
