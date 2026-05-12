export type NavItem = { label: string; href: string };

export type Service = {
  title: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
};

export type TrustMetric = {
  label: string;
  value: string;
};

export type Project = {
  image: string;
  alt: string;
  category: string;
  description: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
};

export type ProcessStep = {
  title: string;
  description: string;
};
