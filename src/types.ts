export interface Service {
  id: string;
  name: string;
  category: 'strength' | 'group' | 'wellness';
  description: string;
  iconName: string;
}

export interface Plan {
  id: string;
  name: string;
  pricePerMonth: number;
  popular: boolean;
  features: string[];
  description: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  date: string;
  comment: string;
  role: string; // e.g., "Member for 2 years" or "Zumba regular"
}

export interface OperatingHour {
  day: string;
  hours: string;
  isOpen24h?: boolean;
}
