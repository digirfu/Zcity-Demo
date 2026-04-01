export interface Business {
  id: string;
  name: string;
  tamilName: string;
  category: 'Grocery' | 'Hotel' | 'Medical' | 'Meat' | 'Fashion' | 'Electronics';
  rating: number;
  image: string;
  popular?: boolean;
  products?: string[];
  phone: string;
  whatsapp: string;
  address: string;
}

export interface NewsItem {
  id: string;
  title: string;
  tamilTitle: string;
  tag?: 'urgent' | 'local' | 'event';
  timestamp: string;
  image?: string;
}

export interface CommunityPost {
  id: string;
  author: string;
  authorAvatar: string;
  content: string;
  tamilContent: string;
  image?: string;
  likes: number;
  comments: number;
  timestamp: string;
}

export interface ServiceProvider {
  id: string;
  name: string;
  tamilName: string;
  category: 'Electrician' | 'Plumber' | 'Hospital' | 'School' | 'Auto Driver';
  phone: string;
  available: boolean;
  rating: number;
}

export interface Institution {
  id: string;
  name: string;
  tamilName: string;
  type: 'School' | 'Library' | 'College' | 'Coaching';
  location: string;
  address: string;
  image: string;
  courses?: string[];
}

export interface CourseOffer {
  id: string;
  courseName: string;
  tamilCourseName: string;
  provider: string;
  duration: string;
}

export interface EvidencePost {
  id: string;
  title: string;
  description: string;
  photoUrl: string;
  timestamp: string;
  location?: {
    latitude: number;
    longitude: number;
    address?: string;
  };
}
