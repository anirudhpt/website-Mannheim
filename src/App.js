import React from 'react';
import ParallaxSection from './components/ParallaxSection';
import ContentSection from './components/ContentSection';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      
      {/* Hero Parallax Section */}
      <ParallaxSection
        backgroundImage="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1500&q=80"
        height="h-screen"
        className="flex items-center justify-center"
      >
        <div className="text-center text-white z-10">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fade-in-up">
            Welcome to Mannheim
          </h1>
          <p className="text-xl md:text-2xl font-light animate-fade-in-up delay-300">
            Empowering Education, Enabling Success
          </p>
        </div>
      </ParallaxSection>

      {/* About Section */}
      <ContentSection>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 text-gray-800">About Mannheim</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            Mannheim is dedicated to providing quality education and guidance for competitive exams. 
            Our experienced faculty and comprehensive resources help students achieve their academic goals 
            through innovative teaching methods and personalized attention.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-semibold mb-4 text-blue-600">Expert Faculty</h3>
              <p className="text-gray-600">Learn from industry experts with years of experience</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-semibold mb-4 text-green-600">Proven Results</h3>
              <p className="text-gray-600">Track record of successful students in competitive exams</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-semibold mb-4 text-purple-600">Modern Infrastructure</h3>
              <p className="text-gray-600">State-of-the-art facilities for optimal learning</p>
            </div>
          </div>
        </div>
      </ContentSection>

      {/* Programs Parallax Section */}
      <ParallaxSection
        backgroundImage="https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=1500&q=80"
        height="h-96"
        className="flex items-center justify-center"
      >
        <div className="text-center text-white z-10">
          <h2 className="text-5xl font-bold mb-4">Our Programs</h2>
          <p className="text-xl">Comprehensive courses for NEET, JEE, and more</p>
        </div>
      </ParallaxSection>

      {/* Programs Content */}
      <ContentSection>
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-8 rounded-xl">
              <h3 className="text-2xl font-bold mb-4">NEET Preparation</h3>
              <p className="mb-4">Comprehensive medical entrance exam preparation</p>
              <ul className="space-y-2">
                <li>• Biology focus with depth</li>
                <li>• Chemistry fundamentals</li>
                <li>• Physics problem solving</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-8 rounded-xl">
              <h3 className="text-2xl font-bold mb-4">JEE Main & Advanced</h3>
              <p className="mb-4">Engineering entrance exam mastery</p>
              <ul className="space-y-2">
                <li>• Mathematics excellence</li>
                <li>• Physics concepts</li>
                <li>• Chemistry applications</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-8 rounded-xl">
              <h3 className="text-2xl font-bold mb-4">Foundation Courses</h3>
              <p className="mb-4">Strong foundation for future success</p>
              <ul className="space-y-2">
                <li>• Class 8-12 curriculum</li>
                <li>• Concept building</li>
                <li>• Regular assessments</li>
              </ul>
            </div>
          </div>
        </div>
      </ContentSection>

      {/* Contact Parallax Section */}
      <ParallaxSection
        backgroundImage="https://images.unsplash.com/photo-1465101178521-c1a9136a3b99?auto=format&fit=crop&w=1500&q=80"
        height="h-96"
        className="flex items-center justify-center"
      >
        <div className="text-center text-white z-10">
          <h2 className="text-5xl font-bold mb-4">Get In Touch</h2>
          <p className="text-xl mb-8">Ready to start your journey to success?</p>
          <button className="bg-white text-gray-800 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors">
            Contact Us Today
          </button>
        </div>
      </ParallaxSection>

      <Footer />
    </div>
  );
}

export default App;
