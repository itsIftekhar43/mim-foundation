


import { createEvent } from './eventService';
import { createPartner } from './partnerService';
import { createActivity } from './activityService';

// Sample data for seeding Firebase
const sampleEvents = [
  {
    title: "Free Medical Camp",
    date: "2024-04-25",
    location: "Community Center, Downtown",
    description: "Providing free medical check-ups and basic healthcare services to the community.",
    image: "https://picsum.photos/seed/medical1/400/300.jpg",
    type: "medical"
  },
  {
    title: "Education Support Program",
    date: "2024-04-28",
    location: "Local School District",
    description: "Distributing school supplies and providing tutoring services for underprivileged children.",
    image: "https://picsum.photos/seed/education1/400/300.jpg",
    type: "education"
  },
  {
    title: "Food Distribution Drive",
    date: "2024-05-02",
    location: "City Food Bank",
    description: "Monthly food distribution program for families in need.",
    image: "https://picsum.photos/seed/food1/400/300.jpg",
    type: "food"
  },
  {
    title: "Women's Empowerment Workshop",
    date: "2024-05-05",
    location: "Community Hall",
    description: "Skills training and awareness program for women in the community.",
    image: "https://picsum.photos/seed/women1/400/300.jpg",
    type: "empowerment"
  },
  {
    title: "Children's Health Camp",
    date: "2024-04-15",
    location: "Pediatric Center",
    description: "Specialized health check-up camp for children under 12 years.",
    image: "https://picsum.photos/seed/children1/400/300.jpg",
    type: "medical"
  },
  {
    title: "Senior Care Program",
    date: "2024-04-10",
    location: "Senior Center",
    description: "Healthcare and support services for elderly community members.",
    image: "https://picsum.photos/seed/senior1/400/300.jpg",
    type: "care"
  }
];

const samplePartners = [
  {
    name: "Global Health Initiative",
    description: "International healthcare organization providing medical support and resources.",
    logo: "https://picsum.photos/seed/partner1/100/100.jpg",
    type: "healthcare"
  },
  {
    name: "Education First Foundation",
    description: "Dedicated to improving educational opportunities for underprivileged children.",
    logo: "https://picsum.photos/seed/partner2/100/100.jpg",
    type: "education"
  },
  {
    name: "Community Food Bank",
    description: "Local organization working to eliminate hunger in our community.",
    logo: "https://picsum.photos/seed/partner3/100/100.jpg",
    type: "food"
  },
  {
    name: "Women's Rights Alliance",
    description: "Advocating for women's rights and empowerment initiatives.",
    logo: "https://picsum.photos/seed/partner4/100/100.jpg",
    type: "empowerment"
  },
  {
    name: "Tech for Good",
    description: "Technology company supporting digital literacy and access programs.",
    logo: "https://picsum.photos/seed/partner5/100/100.jpg",
    type: "technology"
  },
  {
    name: "Green Earth Foundation",
    description: "Environmental organization supporting sustainable community projects.",
    logo: "https://picsum.photos/seed/partner6/100/100.jpg",
    type: "environment"
  }
];

const sampleActivities = [
  {
    title: "Medical Camps",
    description: "Regular free medical check-ups and healthcare services for communities in need.",
    icon: "bi-heart-pulse-fill",
    count: 45,
    date: "2024-04-01",
    category: "healthcare"
  },
  {
    title: "Food Distribution",
    description: "Monthly food distribution programs serving hundreds of families.",
    icon: "bi-basket-fill",
    count: 120,
    date: "2024-04-05",
    category: "food"
  },
  {
    title: "Education Support",
    description: "Providing educational resources and tutoring to underprivileged students.",
    icon: "bi-book-fill",
    count: 85,
    date: "2024-04-10",
    category: "education"
  },
  {
    title: "Women Empowerment",
    description: "Skills training and awareness programs for women's development.",
    icon: "bi-person-arms-up",
    count: 32,
    date: "2024-04-12",
    category: "empowerment"
  },
  {
    title: "Senior Care",
    description: "Healthcare and support services for elderly community members.",
    icon: "bi-person-wheelchair",
    count: 28,
    date: "2024-04-15",
    category: "care"
  },
  {
    title: "Community Development",
    description: "Infrastructure and community building projects.",
    icon: "bi-building",
    count: 15,
    date: "2024-04-18",
    category: "development"
  }
];

// Seed all data
export const seedAllData = async () => {
  try {
    console.log('Seeding events...');
    for (const event of sampleEvents) {
      await createEvent(event);
    }

    console.log('Seeding partners...');
    for (const partner of samplePartners) {
      await createPartner(partner);
    }

    console.log('Seeding activities...');
    for (const activity of sampleActivities) {
      await createActivity(activity);
    }

    console.log('All data seeded successfully!');
  } catch (error) {
    console.error('Error seeding data:', error);
  }
};

// Individual seed functions
export const seedEvents = async () => {
  try {
    console.log('Seeding events...');
    for (const event of sampleEvents) {
      await createEvent(event);
    }
    console.log('Events seeded successfully!');
  } catch (error) {
    console.error('Error seeding events:', error);
  }
};

export const seedPartners = async () => {
  try {
    console.log('Seeding partners...');
    for (const partner of samplePartners) {
      await createPartner(partner);
    }
    console.log('Partners seeded successfully!');
  } catch (error) {
    console.error('Error seeding partners:', error);
  }
};

export const seedActivities = async () => {
  try {
    console.log('Seeding activities...');
    for (const activity of sampleActivities) {
      await createActivity(activity);
    }
    console.log('Activities seeded successfully!');
  } catch (error) {
    console.error('Error seeding activities:', error);
  }
};
