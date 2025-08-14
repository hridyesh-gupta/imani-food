import React, { useState } from 'react';
import { MapPin, Phone, Clock, Mail, Calendar, Users, MessageCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { useToast } from '../hooks/use-toast';
import { restaurantInfo, hours } from '../data/mock';

const ContactPage = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock form submission
    toast({
      title: "Reservation Request Sent!",
      description: "We'll contact you within 1 hour to confirm your reservation.",
    });
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      guests: '',
      message: ''
    });
  };

  const currentHour = new Date().getHours();
  const isOpen = currentHour >= 12 && currentHour < 22;

  return (
    <div className="min-h-screen bg-primary">
      {/* Contact Hero */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto mb-12">
            <h1 className="text-5xl font-bold text-black mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Ready to experience authentic African and Antillean cuisine? 
              Contact us for reservations, catering, or any questions about our menu.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="pb-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Phone */}
            <div className="card-white text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-lime-100 rounded-full">
                  <Phone size={32} className="text-black" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">Call Us</h3>
              <p className="text-gray-600 mb-4">
                Speak directly with our team for immediate assistance
              </p>
              <a 
                href={`tel:${restaurantInfo.phone}`}
                className="btn-primary inline-block"
              >
                {restaurantInfo.phone}
              </a>
              <p className="text-sm text-gray-500 mt-3">
                {isOpen ? 'We\'re currently open' : 'Currently closed - we\'ll call back'}
              </p>
            </div>

            {/* Location */}
            <div className="card-white text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-lime-100 rounded-full">
                  <MapPin size={32} className="text-black" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">Visit Us</h3>
              <p className="text-gray-600 mb-4">
                Come and experience our warm, welcoming atmosphere
              </p>
              <address className="not-italic text-black font-medium mb-4">
                {restaurantInfo.address}
              </address>
              <button 
                className="btn-secondary"
                onClick={() => window.open('https://maps.google.com?q=Esplanade+des+Récréations+22,+Meyrin', '_blank')}
              >
                Get Directions
              </button>
            </div>

            {/* Online Ordering */}
            <div className="card-white text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-lime-100 rounded-full">
                  <MessageCircle size={32} className="text-black" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">Order Online</h3>
              <p className="text-gray-600 mb-4">
                Quick and convenient delivery to your door
              </p>
              <div className="space-y-3">
                <button 
                  className="btn-primary w-full"
                  onClick={() => window.open('https://www.ubereats.com', '_blank')}
                >
                  Uber Eats
                </button>
                <button 
                  className="btn-secondary w-full"
                  onClick={() => window.open('https://www.just-eat.ch', '_blank')}
                >
                  Just Eat
                </button>
              </div>
            </div>
          </div>

          {/* Reservation Form & Hours */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Reservation Form */}
            <Card className="p-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-lime-100 rounded-lg">
                  <Calendar size={24} className="text-black" />
                </div>
                <h2 className="text-2xl font-semibold text-black">Make a Reservation</h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your full name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+41 XX XXX XX XX"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date">Preferred Date *</Label>
                    <Input
                      id="date"
                      name="date"
                      type="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time">Preferred Time *</Label>
                    <Input
                      id="time"
                      name="time"
                      type="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      min="12:00"
                      max="21:30"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="guests">Number of Guests *</Label>
                    <Input
                      id="guests"
                      name="guests"
                      type="number"
                      value={formData.guests}
                      onChange={handleInputChange}
                      placeholder="2"
                      min="1"
                      max="20"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Special Requests</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Any dietary restrictions, special occasions, or other requests..."
                    rows={4}
                  />
                </div>

                <Button type="submit" className="w-full btn-primary">
                  <Calendar className="mr-2" size={20} />
                  Request Reservation
                </Button>

                <p className="text-sm text-gray-500 text-center">
                  We'll contact you within 1 hour to confirm your reservation.
                  For urgent requests, please call us directly.
                </p>
              </form>
            </Card>

            {/* Hours & Info */}
            <div className="space-y-8">
              {/* Opening Hours */}
              <Card className="p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="p-2 bg-lime-100 rounded-lg">
                    <Clock size={24} className="text-black" />
                  </div>
                  <h2 className="text-2xl font-semibold text-black">Opening Hours</h2>
                </div>

                <div className="space-y-3">
                  {Object.entries(hours).map(([day, time]) => (
                    <div key={day} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                      <span className={`font-medium ${
                        day === new Date().toLocaleDateString('en-US', { weekday: 'long' }) 
                          ? 'text-black' 
                          : 'text-gray-600'
                      }`}>
                        {day}
                      </span>
                      <span className={`${
                        day === new Date().toLocaleDateString('en-US', { weekday: 'long' }) 
                          ? 'text-black font-semibold' 
                          : 'text-gray-600'
                      }`}>
                        {time}
                      </span>
                    </div>
                  ))}
                </div>

                <div className={`mt-6 p-4 rounded-lg border ${
                  isOpen 
                    ? 'bg-green-50 border-green-200 text-green-700'
                    : 'bg-red-50 border-red-200 text-red-700'
                }`}>
                  <div className="flex items-center space-x-2">
                    <Clock size={16} />
                    <span className="text-sm font-medium">
                      {isOpen ? 'Currently Open' : 'Currently Closed'}
                    </span>
                  </div>
                  <p className="text-xs mt-1">
                    {isOpen ? 'Accepting walk-ins and reservations' : 'Next opening: Tomorrow 12:00 PM'}
                  </p>
                </div>
              </Card>

              {/* Additional Info */}
              <Card className="p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="p-2 bg-lime-100 rounded-lg">
                    <Users size={24} className="text-black" />
                  </div>
                  <h2 className="text-2xl font-semibold text-black">Group Events & Catering</h2>
                </div>

                <div className="space-y-4">
                  <p className="text-gray-600">
                    Planning a special event? We offer catering services for:
                  </p>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Corporate events and meetings</li>
                    <li>• Birthday parties and celebrations</li>
                    <li>• Cultural events and festivals</li>
                    <li>• Private dining for groups (15+ people)</li>
                  </ul>
                  <p className="text-sm text-gray-500">
                    Contact us at least 48 hours in advance for group bookings and catering orders.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-black mb-4">
              Find Us in Meyrin
            </h2>
            <p className="text-gray-600">
              Conveniently located with accessible parking and public transport nearby
            </p>
          </div>
          
          <div className="card-custom text-center">
            <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center mb-6">
              <div className="text-center">
                <MapPin size={48} className="text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Interactive map coming soon</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div>
                <h4 className="font-semibold text-black mb-2">Address</h4>
                <p className="text-gray-600 text-sm">
                  {restaurantInfo.address}
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-black mb-2">Parking</h4>
                <p className="text-gray-600 text-sm">
                  Wheelchair-accessible parking spaces available nearby
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-black mb-2">Public Transport</h4>
                <p className="text-gray-600 text-sm">
                  Bus stops within walking distance, train station 10 minutes away
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;