import { Business, NewsItem, CommunityPost, ServiceProvider, Institution, CourseOffer, EvidencePost } from './types';

export const BUSINESSES: Business[] = [
  {
    id: '1',
    name: 'Rahman Store',
    tamilName: 'ரஹ்மான் ஸ்டோர்',
    category: 'Grocery',
    rating: 4.4,
    image: 'https://picsum.photos/seed/grocery/400/300',
    popular: true,
    products: ['Ponni Rice', 'Gold Winner Oil', 'Aachi Masala', 'Local Snacks'],
    phone: '+919876543210',
    whatsapp: '+919876543210',
    address: 'Bazaar Street, Melapalayam'
  },
  {
    id: '2',
    name: 'Bismi Chicken Stall',
    tamilName: 'பிஸ்மி சிக்கன் ஸ்டால்',
    category: 'Meat',
    rating: 4.2,
    image: 'https://picsum.photos/seed/meat/400/300',
    popular: true,
    phone: '+919876543211',
    whatsapp: '+919876543211',
    address: 'Main Road, Melapalayam'
  },
  {
    id: '3',
    name: 'Al Noor Medicals',
    tamilName: 'அல் நூர் மெடிக்கல்ஸ்',
    category: 'Medical',
    rating: 4.7,
    image: 'https://picsum.photos/seed/pharmacy/400/300',
    phone: '+919876543212',
    whatsapp: '+919876543212',
    address: 'Hospital Road, Melapalayam'
  },
  {
    id: '4',
    name: 'Hotel Zam Zam',
    tamilName: 'ஹோட்டல் ஜம் ஜம்',
    category: 'Hotel',
    rating: 4.5,
    image: 'https://picsum.photos/seed/biryani/400/300',
    popular: true,
    products: ['Mutton Biryani', 'Parotta', 'Chicken 65'],
    phone: '+919876543213',
    whatsapp: '+919876543213',
    address: 'Sandhai Road, Melapalayam'
  }
];

export const NEWS: NewsItem[] = [
  {
    id: '1',
    title: 'Water Supply Maintenance in Ward 12',
    tamilTitle: 'வார்டு 12-ல் குடிநீர் விநியோக பராமரிப்பு பணி',
    tag: 'urgent',
    timestamp: '2 hours ago',
    image: 'https://picsum.photos/seed/water/600/400'
  },
  {
    id: '2',
    title: 'Ramzan Night Bazaar Open at Bazaar Street',
    tamilTitle: 'பஜார் வீதியில் ரம்ஜான் இரவு பஜார் திறப்பு',
    tag: 'event',
    timestamp: '5 hours ago',
    image: 'https://picsum.photos/seed/bazaar/600/400'
  }
];

export const COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: '1',
    author: 'Ahmed Meeran',
    authorAvatar: 'https://i.pravatar.cc/150?u=ahmed',
    content: 'Great cricket match today at Melapalayam Ground! Melapalayam Youth won by 20 runs.',
    tamilContent: 'இன்று மேலப்பாளையம் மைதானத்தில் சிறப்பான கிரிக்கெட் போட்டி! மேலப்பாளையம் இளைஞர்கள் 20 ரன்கள் வித்தியாசத்தில் வெற்றி பெற்றனர்.',
    likes: 45,
    comments: 12,
    timestamp: '1 hour ago'
  }
];

export const SERVICES: ServiceProvider[] = [
  {
    id: '1',
    name: 'Muthu Electrician',
    tamilName: 'முத்து எலக்ட்ரீஷியன்',
    category: 'Electrician',
    phone: '+919876543214',
    available: true,
    rating: 4.8
  },
  {
    id: '2',
    name: 'Auto Sadiq',
    tamilName: 'ஆட்டோ சாதிக்',
    category: 'Auto Driver',
    phone: '+919876543215',
    available: true,
    rating: 4.6
  }
];

export const INSTITUTIONS: Institution[] = [
  {
    id: '1',
    name: 'Muslim Higher Secondary School',
    tamilName: 'முஸ்லிம் மேல்நிலைப் பள்ளி',
    type: 'School',
    location: 'Hameedim Street',
    image: 'https://picsum.photos/seed/school1/400/300',
    address: 'Hameedim Street, Melapalayam',
    courses: ['State Board - Tamil/English Medium']
  },
  {
    id: '2',
    name: 'Quaide Milleth College',
    tamilName: 'காயிதே மில்லத் கல்லூரி',
    type: 'College',
    location: 'Medavakkam Tank Road',
    image: 'https://picsum.photos/seed/college1/400/300',
    address: 'Medavakkam Tank Road, Melapalayam',
    courses: ['B.A', 'B.Sc', 'B.Com', 'M.A']
  },
  {
    id: '3',
    name: 'Al-Ameen Computer Center',
    tamilName: 'அல்-அமீன் கணினி மையம்',
    type: 'Coaching',
    location: 'Bazaar Street',
    image: 'https://picsum.photos/seed/computer/400/300',
    address: 'Bazaar Street, Melapalayam',
    courses: ['DCA', 'Tally', 'Python', 'Typewriting']
  },
  {
    id: '4',
    name: 'Public Library - Melapalayam',
    tamilName: 'பொது நூலகம் - மேலப்பாளையம்',
    type: 'Library',
    location: 'Bazaar Street',
    image: 'https://picsum.photos/seed/library/400/300',
    address: 'Near Mosque, Melapalayam'
  }
];

export const COURSES: CourseOffer[] = [
  {
    id: '1',
    courseName: 'Tally Prime with GST',
    tamilCourseName: 'டேலி பிரைம் மற்றும் ஜிஎஸ்டி',
    provider: 'Al-Ameen Computer Center',
    duration: '3 Months'
  },
  {
    id: '2',
    courseName: 'NEET Crash Course',
    tamilCourseName: 'நீட் கிராஷ் கோர்ஸ்',
    provider: 'Victory Coaching Academy',
    duration: '45 Days'
  },
  {
    id: '3',
    courseName: 'Tailoring & Embroidery',
    tamilCourseName: 'தையல் மற்றும் எம்பிராய்டரி',
    provider: 'Women Empowerment Center',
    duration: '6 Months'
  }
];

export const MASJIDS = [
  { id: 'm1', name: 'Big Mosque (Periya Palli)', tamilName: 'பெரிய பள்ளிவாசல்', location: 'Bazaar Street', type: 'Juma', image: 'https://picsum.photos/seed/mosque1/400/300' },
  { id: 'm2', name: 'Hidayathul Islam Masjid', tamilName: 'ஹிதாயத்துல் இஸ்லாம்', location: 'Hidayath Nagar', type: 'Juma', image: 'https://picsum.photos/seed/mosque2/400/300' },
  { id: 'm3', name: 'Mohideen Masjid', tamilName: 'முஹைதீன் பள்ளிவாசல்', location: 'South Street', type: 'Thaikka', image: 'https://picsum.photos/seed/mosque3/400/300' },
  { id: 'm4', name: 'Masjidul Abrar', tamilName: 'மஸ்ஜிதுல் அப்ரார்', location: 'Main Road', type: 'Juma', image: 'https://picsum.photos/seed/mosque4/400/300' },
];

export const SAMPLE_EVIDENCE_POSTS: EvidencePost[] = [
  {
    id: 'e1',
    title: 'Street Light Issue',
    description: 'The street light near Bazaar Street mosque is not working for the past 3 days. It is very dark at night.',
    photoUrl: 'https://picsum.photos/seed/streetlight/600/400',
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    location: {
      latitude: 8.7139,
      longitude: 77.7126,
      address: 'Bazaar Street, Melapalayam'
    }
  },
  {
    id: 'e2',
    title: 'Garbage Collection Delay',
    description: 'Garbage has not been collected in Ward 12 for 2 days. The bin is overflowing.',
    photoUrl: 'https://picsum.photos/seed/garbage/600/400',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    location: {
      latitude: 8.7150,
      longitude: 77.7140,
      address: 'Ward 12, Melapalayam'
    }
  }
];
