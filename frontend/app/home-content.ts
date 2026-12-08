type Client = { name: string; logo?: string };
type Certification = { name: string; issuer: string };
type CaseStudy = { title: string; summary: string; href: string };
type Testimonial = { quote: string; name: string; company: string };

export const clients: Client[] = [];
export const certifications: Certification[] = [];
export const caseStudies: CaseStudy[] = [];
export const testimonials: Testimonial[] = [];
