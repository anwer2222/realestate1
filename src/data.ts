const sampleListings = [
    {
      id: '1',
      title: 'Modern family home',
      priceLabel: '$850,000',
      price: 850000,
      beds: 4,
      baths: 3,
      sqft: 2800,
      image: '/listing1.png',
      images: ['/listing1.png', '/listing2.png', '/listing3.png'],
      location: 'Palo Alto, CA',
      description: 'Beautiful modern family home with open-plan living, chef kitchen, and large backyard.',
      features: ['Updated kitchen', '2-car garage', 'Hardwood floors', 'Central AC'],
      agent: { name: 'Amanda Lee', avatar: '/agent.png', phone: '555-123-4567', email: 'amanda@example.com' }
    },
    {
      id: '2',
      title: 'Cozy bungalow',
      priceLabel: '$420,000',
      price: 420000,
      beds: 2,
      baths: 1,
      sqft: 980,
      image: '/listing2.png',
      images: ['/listing3.png', '/listing4.png'],
      location: 'Portland, OR',
      description: 'Charming bungalow in a quiet neighborhood, perfect starter home.',
      features: ['Large porch', 'New roof', 'Close to transit'],
      agent: { name: 'David Kim', avatar: '/agent.png', phone: '555-987-6543', email: 'david@example.com' }
    },
    // Add more sample items...
  ];
  
  export default sampleListings;