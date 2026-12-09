export const industries = [
  ["✚", "Health Care", "Care workflows, appointment scheduling and patient portals"],
  ["▣", "Learning Management System (LMS)", "Course delivery, assessments and learner progress tracking"],
  ["⌂", "Lending & Mortgage Solutions", "Loan applications, document collection and status tracking"],
  ["▦", "Construction ERP", "Project budgets, procurement and site operations"],
  ["◈", "Automotive", "Vehicle inventory, workshop scheduling and fleet operations"],
  ["▤", "Retail & e-commerce", "Sales, inventory and fulfilment"],
  ["◇", "Logistics & distribution", "Stock movements and dispatch"],
  ["◫", "Professional services", "Bookings and customer portals"],
  ["◎", "Education & training", "Course delivery and enrolment"],
  ["▥", "Finance Solutions", "Financial reporting, approvals and reconciliation workflows"],
  ["⚙", "Field Service", "Work orders, technician dispatch and job updates"],
  ["▤", "Inventory Management System", "Stock levels, purchase orders and warehouse transfers"],
  ["✧", "Agriculture & Education Platform", "Farm records, training resources and field activity tracking"],
  ["▧", "Print Management", "Print requests, label templates and job tracking"],
  ["◉", "Sports and Fitness", "Memberships, class bookings and attendance tracking"],
  ["✈", "Travel & Tourism", "Reservations, itineraries and customer communications"],
  ["◇", "Insurance Platforms", "Policy administration, claims intake and status tracking"],
] as const;

export function industryAnchor(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
