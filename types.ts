import React from 'react';

export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  targetAudience: string;
  benefits: string[];
  // Fix: Replaced JSX.Element with React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactElement;
}

export interface Testimonial {
  quote: string;
  name: string;
  company: string;
  imageUrl: string;
}
