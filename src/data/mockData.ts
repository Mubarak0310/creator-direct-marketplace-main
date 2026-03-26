export interface Creator {
  id: string;
  name: string;
  bio: string;
  upiId: string;
  avatar: string;
  templateCount: number;
}

export interface Template {
  id: string;
  creatorId: string;
  title: string;
  category: string;
  price: number;
  thumbnail: string;
  creatorName: string;
  creatorAvatar: string;
}

export const categories = [
  "All",
  "Wedding",
  "Resume",
  "Business Card",
  "Social Media",
  "Presentation",
  "Invitation",
] as const;

export const creators: Creator[] = [
  {
    id: "c1",
    name: "Priya Sharma",
    bio: "Wedding & invitation specialist with 5+ years of design experience.",
    upiId: "priya@upi",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
    templateCount: 12,
  },
  {
    id: "c2",
    name: "Arjun Mehta",
    bio: "Minimalist resume & business card designer.",
    upiId: "arjun@upi",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun",
    templateCount: 8,
  },
  {
    id: "c3",
    name: "Neha Patel",
    bio: "Social media templates that pop. Bold colors, clean layouts.",
    upiId: "neha@upi",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Neha",
    templateCount: 15,
  },
];

export const templates: Template[] = [
  {
    id: "t1",
    creatorId: "c1",
    title: "Royal Floral Wedding Suite",
    category: "Wedding",
    price: 499,
    thumbnail: "",
    creatorName: "Priya Sharma",
    creatorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
  },
  {
    id: "t2",
    creatorId: "c1",
    title: "Minimalist Gold Invitation",
    category: "Invitation",
    price: 299,
    thumbnail: "",
    creatorName: "Priya Sharma",
    creatorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
  },
  {
    id: "t3",
    creatorId: "c2",
    title: "Clean Modern Resume",
    category: "Resume",
    price: 199,
    thumbnail: "",
    creatorName: "Arjun Mehta",
    creatorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun",
  },
  {
    id: "t4",
    creatorId: "c2",
    title: "Executive Business Card",
    category: "Business Card",
    price: 149,
    thumbnail: "",
    creatorName: "Arjun Mehta",
    creatorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun",
  },
  {
    id: "t5",
    creatorId: "c3",
    title: "Instagram Story Pack",
    category: "Social Media",
    price: 399,
    thumbnail: "",
    creatorName: "Neha Patel",
    creatorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Neha",
  },
  {
    id: "t6",
    creatorId: "c3",
    title: "LinkedIn Banner Set",
    category: "Social Media",
    price: 249,
    thumbnail: "",
    creatorName: "Neha Patel",
    creatorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Neha",
  },
  {
    id: "t7",
    creatorId: "c1",
    title: "Rustic Charm Wedding Kit",
    category: "Wedding",
    price: 599,
    thumbnail: "",
    creatorName: "Priya Sharma",
    creatorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
  },
  {
    id: "t8",
    creatorId: "c2",
    title: "Startup Pitch Deck",
    category: "Presentation",
    price: 449,
    thumbnail: "",
    creatorName: "Arjun Mehta",
    creatorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun",
  },
];
