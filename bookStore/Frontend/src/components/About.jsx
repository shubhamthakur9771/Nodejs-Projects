import React from 'react';
import banner from "../../src/Banner.jpg"
import { useNavigate } from 'react-router-dom'
import Navbar from './Navbar';

const AboutUs = () => {
  const navigate = useNavigate();
 
  const handleRedirect = () => {
    navigate('/'); // Navigate to the '/about' route
  };
  return (
    <div className="about-us ">
      <Navbar/>


      {/* Our Story Section */}
      <section className="py-16 px-8 bg-white mt-12 ">
        <h2 className="text-4xl font-semibold text-center mb-8 text-pink-500">Our Story</h2>
        <div className="flex flex-col lg:flex-row items-center justify-center space-y-6 lg:space-y-0 lg:space-x-12">
          <div className="lg:w-1/2">

            <img src={banner} alt="Our Story" className="w-3/4 h-auto rounded-lg shadow-lg" />
            
          </div>
          <div className="lg:w-1/2">
            <p className="text-lg text-gray-700">
            Welcome to bookstore, your go-to destination for discovering a world of stories, 
            knowledge, and adventure. We believe in the power of books to inspire, educate, 
            
            and transport readers into new realms of imagination. Our collection spans various 
            genres, from bestsellers and timeless classics to hidden gems and indie publications.

            At bookstore, we are more than just a bookstore—we are a community of passionate readers.
            Whether you're an avid bookworm or a casual reader, we offer a wide selection tailored to
            your unique interests. Our team is dedicated to providing personalized recommendations 
            and creating an exceptional shopping experience for every visitor.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-8 bg-gray-100">
        <h2 className="text-4xl font-semibold text-center mb-8 text-pink-500">Why Choose Us?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          <div className="feature-card text-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition">
            <img src={banner} alt="Interactive Reading" className="mx-auto mb-4 w-16 h-16" />
            <h3 className="text-xl font-semibold mb-2">Interactive Reading</h3>
            <p className="text-gray-600">Let kids interact with stories and characters for fun learning.</p>
          </div>
          <div className="feature-card text-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition">
            <img src={banner} alt="Age Appropriate" className="mx-auto mb-4 w-16 h-16" />
            <h3 className="text-xl font-semibold mb-2">Age-Appropriate Categories</h3>
            <p className="text-gray-600">Books for every age group to encourage continuous learning.</p>
          </div>
          <div className="feature-card text-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition">
            <img src={banner} alt="Personalized Recommendations" className="mx-auto mb-4 w-16 h-16" />
            <h3 className="text-xl font-semibold mb-2">Personalized Recommendations</h3>
            <p className="text-gray-600">Tailored suggestions to match your child's reading interests.</p>
          </div>
        </div>
      </section>

    
      {/* Testimonials Section */}
      <section className="py-16 px-8 bg-gray-100">
        <h2 className="text-4xl font-semibold text-center mb-8 text-pink-500">What Our Readers Say</h2>
        <div className="flex flex-col sm:flex-row justify-center space-y-6 sm:space-y-0 sm:space-x-12">
          <div className="testimonial-card text-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition">
            <p className="text-gray-600">"An amazing platform that got my kids hooked on books!"</p>
            <span className="block mt-4 font-semibold">- Parent</span>
          </div>
          <div className="testimonial-card text-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition">
            <p className="text-gray-600">"Our favorite website for discovering new stories every day!"</p>
            <span className="block mt-4 font-semibold">- Reader</span>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 px-8 bg-pink-500 text-white text-center">
        <h2 className="text-4xl font-semibold mb-4">Join Our Journey</h2>
        <p className="text-lg mb-8">Explore thousands of stories, sign up for our newsletter, and begin your adventure today!</p>
        <button className="bg-yellow-500 text-black py-2 px-8 rounded-full text-lg hover:bg-yellow-600 transition" 
        onClick={handleRedirect}
        >Start Exploring</button>
      </section>

      {/* Footer Section */}
      <footer className="py-8 px-8 bg-gray-800 text-white text-center">
        <p>Contact us at: info@storybookwebsite.com</p>
        <div className="mt-4">
          <a href="https://facebook.com" className="text-white mx-4">Facebook</a>
          <a href="https://twitter.com" className="text-white mx-4">Twitter</a>
        </div>
      </footer>
    </div>
  );
};

export default AboutUs;
