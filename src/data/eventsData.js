export const eventsData = [
  {
    id: 1,
    title: "Free Medical Camp",
    date: "2026-05-15",
    location: "Community Center, Downtown",
    description: "Providing free medical check-ups and basic healthcare services to the community.",
    image: "https://picsum.photos/seed/medical1/400/300.jpg",
    type: "medical"
  },
  {
    id: 2,
    title: "Education Support Program",
    date: "2026-05-20",
    location: "Local School District",
    description: "Distributing school supplies and providing tutoring services for underprivileged children.",
    image: "https://picsum.photos/seed/education1/400/300.jpg",
    type: "education"
  },
  {
    id: 3,
    title: "Food Distribution Drive",
    date: "2026-06-02",
    location: "City Food Bank",
    description: "Monthly food distribution program for families in need.",
    image: "https://picsum.photos/seed/food1/400/300.jpg",
    type: "food"
  },
  {
    id: 4,
    title: "Youth Sports Camp",
    date: "2026-06-10",
    location: "Sports Complex",
    description: "Summer sports program for children and teenagers promoting physical fitness.",
    image: "https://picsum.photos/seed/sports1/400/300.jpg",
    type: "sports"
  },
  {
    id: 5,
    title: "Environmental Cleanup",
    date: "2026-06-15",
    location: "City Park",
    description: "Community cleanup initiative to maintain and improve local parks and public spaces.",
    image: "https://picsum.photos/seed/environment1/400/300.jpg",
    type: "environment"
  },
  {
    id: 6,
    title: "Digital Literacy Workshop",
    date: "2026-06-20",
    location: "Tech Center",
    description: "Teaching basic computer skills and internet usage to seniors and adults.",
    image: "https://picsum.photos/seed/digital1/400/300.jpg",
    type: "technology"
  },
  {
    id: 7,
    title: "Women's Empowerment Workshop",
    date: "2026-03-15",
    location: "Community Hall",
    description: "Skills training and awareness program for women in the community.",
    image: "https://picsum.photos/seed/women1/400/300.jpg",
    type: "empowerment"
  },
  {
    id: 8,
    title: "Children's Health Camp",
    date: "2026-02-10",
    location: "Pediatric Center",
    description: "Specialized health check-up camp for children under 12 years.",
    image: "https://picsum.photos/seed/children1/400/300.jpg",
    type: "medical"
  },
  {
    id: 9,
    title: "Senior Care Program",
    date: "2026-01-20",
    location: "Senior Center",
    description: "Healthcare and support services for elderly community members.",
    image: "https://picsum.photos/seed/senior1/400/300.jpg",
    type: "care"
  },
  {
    id: 10,
    title: "Blood Donation Camp",
    date: "2026-01-15",
    location: "City Hospital",
    description: "Blood donation drive to support local hospitals and emergency services.",
    image: "https://picsum.photos/seed/blood1/400/300.jpg",
    type: "medical"
  },
  {
    id: 11,
    title: "Winter Clothing Drive",
    date: "2026-01-10",
    location: "Community Center",
    description: "Collection and distribution of warm clothing for families in need during winter.",
    image: "https://picsum.photos/seed/clothing1/400/300.jpg",
    type: "donation"
  },
  {
    id: 12,
    title: "Career Counseling Fair",
    date: "2026-01-05",
    location: "Convention Center",
    description: "Career guidance and job placement assistance for unemployed youth and adults.",
    image: "https://picsum.photos/seed/career1/400/300.jpg",
    type: "education"
  }
];

export const categorizeEvents = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcoming = [];
  const previous = [];

  eventsData.forEach(event => {
    const eventDate = new Date(event.date);
    eventDate.setHours(0, 0, 0, 0);

    if (eventDate >= today) {
      upcoming.push(event);
    } else {
      previous.push(event);
    }
  });

  return { upcoming, previous };
};
