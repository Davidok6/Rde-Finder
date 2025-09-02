
import React from 'react';

// Generic Icon Props
interface IconProps {
  className?: string;
}

export const UberIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} fill="white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-1-12h2v8h-2v-8zm-4 2h2v4h-2v-4zm8 0h2v4h-2v-4z"/>
  </svg>
);

export const BoltIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} fill="#00C853" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
  </svg>
);

export const InDriverIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} fill="#35B4E7" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="inDriverTitle">
        <title id="inDriverTitle">inDriver Icon</title>
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm3.364 16.364L12 12.545l-3.364 3.819-1.09-1.228 3.818-4.137-3.818-4.136 1.09-1.228L12 10.091l3.364-3.818 1.09 1.228-3.818 4.136 3.818 4.137-1.09 1.228z"/>
    </svg>
);


export const RidaIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} fill="#FFD600" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="ridaTitle">
        <title id="ridaTitle">Rida Icon</title>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.2 14.4V7.6h2.4c1.76 0 3 .52 3.84 1.56.84 1.04.84 2.52.84 4.44v.84c0 1.92-.28 3.2-1.12 4.12-.84.92-2.08 1.4-3.56 1.4h-2.24zm1.12-1.2h1.12c1.2 0 1.96-.28 2.24-.84s.44-1.4.44-2.8v-.84c0-1.4-.16-2.24-.44-2.8s-1.04-.84-2.24-.84H11.92v8.88z"/>
    </svg>
);


export const MapPinIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
  </svg>
);

export const CarIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-6H3l4 6h10zm-5 4a2 2 0 100-4 2 2 0 000 4zM5 20a2 2 0 100-4 2 2 0 000 4z"></path>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M5 10V6a2 2 0 012-2h10a2 2 0 012 2v4"></path>
  </svg>
);

export const SearchIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
    </svg>
);

export const TimeIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
    </svg>
);

export const TagIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5a2 2 0 012 2v5a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2z"></path>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12v5a2 2 0 01-2 2H8a2 2 0 01-2-2v-5m15-2l-6-6h-5a2 2 0 00-2 2v5a2 2 0 002 2h5l6-6z"></path>
    </svg>
);

export const StarIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);
