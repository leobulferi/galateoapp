export interface Profile {
  id: number;
  name: string;
  age: number;
  location: string;
  image: string;
  interests: string[];
  description: string;
  features: string[];
}

export const profiles: Profile[] = [
  {
    id: 1,
    name: "Sofia",
    age: 28,
    location: "Milan",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    interests: ["sushi", "art galleries", "travel"],
    description: "Art curator with a passion for Japanese cuisine",
    features: ["brunette", "italian", "foodie"]
  },
  {
    id: 2,
    name: "Laura",
    age: 26,
    location: "Milan",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
    interests: ["fine dining", "photography", "yoga"],
    description: "Fashion designer who loves exploring new restaurants",
    features: ["blonde", "italian", "creative"]
  },
  {
    id: 3,
    name: "Isabella",
    age: 29,
    location: "Milan",
    image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df",
    interests: ["cooking", "wine tasting", "theater"],
    description: "Food critic with a sweet spot for authentic Italian cuisine",
    features: ["brunette", "italian", "food expert"]
  },
  {
    id: 4,
    name: "Valentina",
    age: 27,
    location: "Rome",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb",
    interests: ["hiking", "photography", "travel"],
    description: "Adventure seeker and nature enthusiast",
    features: ["athletic", "italian", "outdoorsy"]
  },
  {
    id: 5,
    name: "Giulia",
    age: 25,
    location: "Florence",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04",
    interests: ["jazz", "painting", "wine tasting"],
    description: "Artist and music lover seeking cultural connections",
    features: ["redhead", "italian", "artistic"]
  }
];