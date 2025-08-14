import React, { useState } from 'react';
import { Search, Filter, Star, ChefHat } from 'lucide-react';
import { menuCategories } from '../data/mock';

const MenuPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCategories = menuCategories.filter(category => {
    if (activeCategory === 'all') return true;
    return category.id === activeCategory;
  });

  const filteredItems = filteredCategories.flatMap(category =>
    category.items.filter(item =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
    ).map(item => ({ ...item, categoryName: category.name }))
  );

  return (
    <div className="min-h-screen bg-primary">
      {/* Menu Header */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto mb-12">
            <h1 className="text-5xl font-bold text-black mb-6">
              Our Authentic Menu
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Discover the rich culinary traditions of Africa and the Antilles. 
              Each dish is crafted with authentic ingredients and time-honored recipes 
              passed down through generations.
            </p>
          </div>

          {/* Search and Filter */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search dishes or ingredients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-black focus:border-transparent bg-white"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeCategory === 'all'
                  ? 'btn-primary'
                  : 'btn-secondary'
              }`}
            >
              All Categories
            </button>
            {menuCategories.map(category => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  activeCategory === category.id
                    ? 'btn-primary'
                    : 'btn-secondary'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="pb-16">
        <div className="container-custom">
          {searchTerm ? (
            /* Search Results */
            <div className="bg-white rounded-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-black mb-6">
                Search Results ({filteredItems.length} items)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredItems.map((item, index) => (
                  <div key={index} className="menu-item">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-black">{item.name}</h3>
                          {item.popular && (
                            <span className="popular-badge">Popular</span>
                          )}
                        </div>
                        <p className="text-sm text-gray-500 mb-2">{item.categoryName}</p>
                        <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                      </div>
                      <span className="price-badge ml-4">
                        CHF {item.price}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Category View */
            <div className="space-y-12">
              {filteredCategories.map(category => (
                <div key={category.id} className="menu-category">
                  <div className="card-white">
                    <div className="flex items-center space-x-4 mb-8">
                      <div className="p-3 bg-lime-100 rounded-lg">
                        <ChefHat size={32} className="text-black" />
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold text-black mb-2">{category.name}</h2>
                        <p className="text-gray-600">{category.items.length} authentic dishes</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {category.items.map((item, index) => (
                        <div key={index} className="menu-item">
                          <div className="flex justify-between items-start mb-3">
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-2">
                                <h3 className="text-lg font-semibold text-black">{item.name}</h3>
                                {item.popular && (
                                  <span className="popular-badge">Popular</span>
                                )}
                              </div>
                              <p className="text-gray-600 text-sm leading-relaxed mb-3">{item.description}</p>
                            </div>
                            <span className="price-badge ml-4">
                              CHF {item.price}
                            </span>
                          </div>
                          
                          {/* Order Buttons */}
                          <div className="flex space-x-3 pt-3 border-t border-gray-100">
                            <button className="btn-primary flex-1 text-sm py-2">
                              Add to Uber Eats
                            </button>
                            <button className="btn-secondary flex-1 text-sm py-2">
                              Call to Order
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Menu Footer CTA */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-black mb-4">
              Ready to Order?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Experience these authentic flavors today. 
              Order online for delivery or call us for pickup and reservations.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <button 
                className="btn-primary"
                onClick={() => window.open('https://www.ubereats.com', '_blank')}
              >
                Order on Uber Eats
              </button>
              <button 
                className="btn-secondary"
                onClick={() => window.open('https://www.just-eat.ch', '_blank')}
              >
                Order on Just Eat
              </button>
              <button 
                className="btn-secondary"
                onClick={() => window.location.href = 'tel:079913542'}
              >
                Call to Order
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MenuPage;