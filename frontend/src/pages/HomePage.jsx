import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, MapPin, Phone, Utensils, Truck, Users } from 'lucide-react';
import { restaurantInfo, featuredDishes, reviews, services } from '../data/mock';

const HomePage = () => {
  const displayReviews = reviews.slice(0, 3);

  return (
    <div className="min-h-screen bg-primary">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-black mb-6">
              Authentic African & <br />
              <span className="text-gray-700">Antillean Cuisine</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Experience the rich flavors of traditional African and Antillean dishes 
              at Imani Food. From Senegalese Thiep to Congolese Pondu, 
              every dish tells a story of heritage and passion.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-8">
              <div className="flex items-center space-x-2 text-black">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} fill="#fbbf24" className="text-yellow-400" />
                  ))}
                </div>
                <span className="font-semibold">{restaurantInfo.rating} ({restaurantInfo.totalReviews} reviews)</span>
              </div>
              <div className="text-gray-600">•</div>
              <div className="text-black font-medium">{restaurantInfo.priceRange}</div>
            </div>

            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link to="/menu" className="btn-primary">
                View Our Menu
              </Link>
              <button className="btn-secondary" onClick={() => window.open('https://www.ubereats.com', '_blank')}>
                Order on Uber Eats
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Info Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card-white text-center">
              <div className="flex justify-center mb-4">
                <MapPin size={32} className="text-black" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Location</h3>
              <p className="text-gray-600">
                {restaurantInfo.address}
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Wheelchair accessible with parking
              </p>
            </div>

            <div className="card-white text-center">
              <div className="flex justify-center mb-4">
                <Clock size={32} className="text-black" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Hours Today</h3>
              <p className="text-gray-600 font-medium">
                12:00 PM - 10:00 PM
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Open 7 days a week
              </p>
            </div>

            <div className="card-white text-center">
              <div className="flex justify-center mb-4">
                <Phone size={32} className="text-black" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Contact</h3>
              <p className="text-gray-600 font-medium">
                {restaurantInfo.phone}
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Call for reservations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-black mb-4">
              Most Popular Dishes
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our customers' favorite authentic dishes, 
              each prepared with traditional recipes and the finest ingredients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDishes.map((dish, index) => (
              <div key={index} className="card-custom text-center group">
                <div className="relative mb-4">
                  <span className="popular-badge absolute top-0 right-0 z-10">
                    {dish.badge}
                  </span>
                  <div className="w-full h-48 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                    <Utensils size={48} className="text-gray-400" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-black">
                  {dish.name}
                </h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {dish.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="price-badge">
                    CHF {dish.price}
                  </span>
                  <Link to="/menu" className="text-black hover:text-gray-700 font-medium text-sm">
                    View Details →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/menu" className="btn-primary">
              See Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-black mb-4">
              How We Serve You
            </h2>
            <p className="text-xl text-gray-600">
              Multiple convenient options to enjoy our authentic cuisine
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card-white text-center">
              <div className="flex justify-center mb-4">
                <Utensils size={40} className="text-black" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Dine-In Experience</h3>
              <p className="text-gray-600 mb-4">
                Enjoy our warm atmosphere with wheelchair-accessible seating. 
                Perfect for families, groups, and solo dining.
              </p>
              <Link to="/contact" className="btn-secondary">
                Make Reservation
              </Link>
            </div>

            <div className="card-white text-center">
              <div className="flex justify-center mb-4">
                <Truck size={40} className="text-black" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Delivery & Takeaway</h3>
              <p className="text-gray-600 mb-4">
                Fast delivery through Uber Eats and Just Eat, 
                or call us directly for takeaway orders.
              </p>
              <button 
                className="btn-secondary"
                onClick={() => window.open('https://www.ubereats.com', '_blank')}
              >
                Order Online
              </button>
            </div>

            <div className="card-white text-center">
              <div className="flex justify-center mb-4">
                <Users size={40} className="text-black" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Catering Services</h3>
              <p className="text-gray-600 mb-4">
                Large group orders welcome! We cater events 
                and provide generous portions for any occasion.
              </p>
              <Link to="/contact" className="btn-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-black mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-600">
              Authentic flavors that bring back memories and create new ones
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {displayReviews.map((review, index) => (
              <div key={index} className="card-custom">
                <div className="flex items-center justify-between mb-4">
                  <div className="stars">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">{review.timeAgo}</span>
                </div>
                <p className="text-gray-700 mb-4 italic leading-relaxed">
                  "{review.text}"
                </p>
                <div className="text-black font-semibold">
                  – {review.name}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/about" className="btn-primary">
              Read All Reviews
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="card-custom text-center max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-black mb-4">
              Ready to Experience Authentic African Cuisine?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Join us for an unforgettable culinary journey through the rich flavors of Africa and the Antilles.
              Every dish is prepared with love and traditional techniques passed down through generations.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link to="/menu" className="btn-primary">
                Explore Menu
              </Link>
              <Link to="/contact" className="btn-secondary">
                Make Reservation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;