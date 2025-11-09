export const hotels = [
  {
    id: 1,
    name: "Grand Luxury Resort",
    location: "Miami Beach, Florida",
    rating: 4.8,
    reviews: 1243,
    price: 299,
    image: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1001965/pexels-photo-1001965.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2096983/pexels-photo-2096983.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1838554/pexels-photo-1838554.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    amenities: ["Pool", "WiFi", "Spa", "Restaurant", "Gym", "Beach Access", "Concierge", "Room Service"],
    facilities: ["Outdoor Pool", "Fitness Center", "Full-Service Spa", "Multiple Restaurants", "Beach Bar", "Water Sports Center", "Business Center", "Valet Parking"],
    description: "Beachfront luxury resort with stunning ocean views and world-class amenities.",
    fullDescription: "Experience the pinnacle of luxury at Grand Luxury Resort, where pristine beaches meet sophisticated elegance. Our oceanfront property offers spacious suites with private balconies, world-class dining experiences, and a full-service spa. Whether you're seeking relaxation or adventure, our resort provides the perfect backdrop for an unforgettable getaway.",
    policies: {
      checkIn: "3:00 PM",
      checkOut: "11:00 AM",
      cancellation: "Free cancellation up to 48 hours before arrival",
      pets: "Pet-friendly with additional fees",
      smoking: "Non-smoking property"
    },
    roomTypes: [
      { name: "Ocean View Suite", size: "650 sq ft", beds: "1 King", price: 299, guests: 2 },
      { name: "Beachfront Villa", size: "1200 sq ft", beds: "2 King", price: 499, guests: 4 },
      { name: "Presidential Suite", size: "2000 sq ft", beds: "3 King", price: 799, guests: 6 }
    ]
  },
  {
    id: 2,
    name: "Mountain View Lodge",
    location: "Aspen, Colorado",
    rating: 4.6,
    reviews: 892,
    price: 249,
    image: "https://images.pexels.com/photos/2506988/pexels-photo-2506988.jpeg?auto=compress&cs=tinysrgb&w=800",
    amenities: ["Ski Access", "WiFi", "Fireplace", "Restaurant"],
    description: "Cozy mountain lodge perfect for winter getaways with ski-in/ski-out access."
  },
  {
    id: 3,
    name: "Urban Boutique Hotel",
    location: "New York City, NY",
    rating: 4.7,
    reviews: 2156,
    price: 349,
    image: "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800",
    amenities: ["WiFi", "Rooftop Bar", "Concierge", "Gym"],
    description: "Modern boutique hotel in the heart of Manhattan with rooftop city views."
  },
  {
    id: 4,
    name: "Tropical Paradise Resort",
    location: "Maui, Hawaii",
    rating: 4.9,
    reviews: 1876,
    price: 399,
    image: "https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=800",
    amenities: ["Beach Access", "Pool", "Spa", "WiFi", "Water Sports"],
    description: "Tropical paradise with pristine beaches and luxurious accommodations."
  },
  {
    id: 5,
    name: "Historic Downtown Inn",
    location: "Charleston, South Carolina",
    rating: 4.5,
    reviews: 654,
    price: 189,
    image: "https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=800",
    amenities: ["WiFi", "Breakfast Included", "Historic Tours"],
    description: "Charming historic inn in the heart of Charleston's historic district."
  },
  {
    id: 6,
    name: "Desert Oasis Resort",
    location: "Scottsdale, Arizona",
    rating: 4.7,
    reviews: 1032,
    price: 279,
    image: "https://images.pexels.com/photos/1838554/pexels-photo-1838554.jpeg?auto=compress&cs=tinysrgb&w=800",
    amenities: ["Pool", "Golf Course", "Spa", "WiFi", "Restaurant"],
    description: "Luxurious desert resort with championship golf and stunning sunset views."
  },
  {
    id: 7,
    name: "Lakeside Retreat",
    location: "Lake Tahoe, California",
    rating: 4.6,
    reviews: 743,
    price: 229,
    image: "https://images.pexels.com/photos/1001965/pexels-photo-1001965.jpeg?auto=compress&cs=tinysrgb&w=800",
    amenities: ["Lake Access", "WiFi", "Kayaking", "Restaurant"],
    description: "Peaceful lakeside retreat perfect for nature lovers and outdoor enthusiasts."
  },
  {
    id: 8,
    name: "Coastal Cliffside Hotel",
    location: "Big Sur, California",
    rating: 4.8,
    reviews: 921,
    price: 329,
    image: "https://images.pexels.com/photos/2096983/pexels-photo-2096983.jpeg?auto=compress&cs=tinysrgb&w=800",
    amenities: ["Ocean Views", "WiFi", "Restaurant", "Spa"],
    description: "Breathtaking cliffside hotel with panoramic Pacific Ocean views."
  }
];
