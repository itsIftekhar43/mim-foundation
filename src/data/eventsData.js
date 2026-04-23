export const eventsData = [
  {
    id: 1,
    title: "Free Medical Camp",
    date: "2024-04-25",
    location: "Community Center, Downtown",
    description: "Providing free medical check-ups and basic healthcare services to the community.",
    image: "https://picsum.photos/seed/medical1/400/300.jpg",
    type: "medical"
  },
  {
    id: 2,
    title: "Education Support Program",
    date: "2024-04-28",
    location: "Local School District",
    description: "Distributing school supplies and providing tutoring services for underprivileged children.",
    image: "https://picsum.photos/seed/education1/400/300.jpg",
    type: "education"
  },
  {
    id: 3,
    title: "Food Distribution Drive",
    date: "2024-05-02",
    location: "City Food Bank",
    description: "Monthly food distribution program for families in need.",
    image: "https://picsum.photos/seed/food1/400/300.jpg",
    type: "food"
  },
  {
    id: 4,
    title: "Women's Empowerment Workshop",
    date: "2024-05-05",
    location: "Community Hall",
    description: "Skills training and awareness program for women in the community.",
    image: "https://picsum.photos/seed/women1/400/300.jpg",
    type: "empowerment"
  },
  {
    id: 5,
    title: "Children's Health Camp",
    date: "2024-04-15",
    location: "Pediatric Center",
    description: "Specialized health check-up camp for children under 12 years.",
    image: "https://picsum.photos/seed/children1/400/300.jpg",
    type: "medical"
  },
  {
    id: 6,
    title: "Senior Care Program",
    date: "2024-04-10",
    location: "Senior Center",
    description: "Healthcare and support services for elderly community members.",
    image: "https://picsum.photos/seed/senior1/400/300.jpg",
    type: "care"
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
