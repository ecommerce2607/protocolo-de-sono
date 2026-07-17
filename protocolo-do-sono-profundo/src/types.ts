export interface Step {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  details: string[];
  benefit: string;
}

export interface Testimonial {
  id: number;
  name: string;
  age: number;
  location: string;
  role: string;
  avatarUrl: string;
  rating: number;
  title: string;
  text: string;
  beforeTime: string;
  afterTime: string;
  hasDeviceData?: boolean;
  deviceSleepScoreBefore?: number;
  deviceSleepScoreAfter?: number;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export interface OrderBump {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice: number;
  badge: string;
}
