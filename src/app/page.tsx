"use client";
import React from "react";

const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-orange-50 to-yellow-100 text-gray-900">
      {/* Navbar */}
      <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-orange-600">FoodieHub</h1>
          <nav className="space-x-6 hidden md:flex font-medium">
            <a href="#" className="hover:text-orange-600 transition-colors">Home</a>
            <a href="#menu" className="hover:text-orange-600 transition-colors">Menu</a>
            <a href="#about" className="hover:text-orange-600 transition-colors">About</a>
            <a href="#contact" className="hover:text-orange-600 transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center py-32 px-6"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1920&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-orange-400/80 to-red-400/80"></div>
        <div className="relative z-10 flex flex-col items-center justify-center text-center text-white">
          <h2 className="text-5xl font-extrabold mb-4 flex items-center gap-4">
            <span>Delicious Meals, Anytime</span>
            {/* Utensils Crossed SVG Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="50"
              height="50"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0"
            >
              <path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8" />
              <path d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 1.8.7 2.5 0l2.3-2.3" />
              <path d="M22 16l-2.3-2.3a3 3 0 0 0-4.2 0l-1.8 1.8a3 3 0 0 0 0 4.2L16 22" />
              <path d="m15 15-1-1" />
              <path d="M3.3 20.7 9 15l-1-1-6 6h3v3z" />
            </svg>
          </h2>
          <p className="text-xl mb-6 max-w-2xl">
            Taste the best dishes crafted with love & fresh ingredients.
          </p>
          <button className="px-8 py-3 bg-white text-orange-600 font-semibold rounded-full hover:scale-105 transition-transform shadow-lg">
            Order Now
          </button>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="container mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold text-center mb-12">🍴 Our Popular Dishes</h3>
        <div className="grid gap-8 md:grid-cols-3">
          {[
            { name: "Cheesy Pizza", img: "https://images.unsplash.com/photo-1734774421809-48eac182a5cd?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
            { name: "Juicy Burger", img: "https://images.unsplash.com/photo-1619810816144-68dbc1f695e8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dr" },
            { name: "Pasta Bowl", img: "https://plus.unsplash.com/premium_photo-1664472667313-46bb205215b8?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
          ].map((dish, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all"
            >
              <img src={dish.img} alt={dish.name} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h4 className="text-lg font-semibold mb-2">{dish.name}</h4>
                <p className="text-gray-600 text-sm mb-3">Freshly prepared & served hot 🍽️</p>
                <button className="px-5 py-2 bg-orange-600 text-white rounded-full hover:bg-orange-700 transition-colors">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-yellow-50 py-16">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <img
            src="https://plus.unsplash.com/premium_photo-1661883237884-263e8de8869b?q=80&w=1189&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Restaurant"
            className="rounded-2xl shadow-lg"
          />
          <div>
            <h3 className="text-3xl font-bold mb-4"> About FoodieHub</h3>
            <p className="text-gray-700 mb-6">
              At FoodieHub, we believe food is not just about taste but an experience. Our chefs
              use fresh, organic ingredients to create mouthwatering dishes you’ll love.
            </p>
            <button className="px-6 py-3 bg-orange-600 text-white rounded-full hover:bg-orange-700 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto px-6 py-16 text-center">
        <h3 className="text-3xl font-bold mb-6">📞 Contact Us</h3>
        <p className="text-gray-600 mb-6">
          Got questions or want to book a table? Reach out to us anytime!
        </p>
        <button className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full hover:scale-105 transition-transform shadow-lg">
          Book a Table
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 text-center py-8 mt-8">
        <p>&copy; 2025 FoodieHub.</p>
      </footer>
    </div>
  );
};

export default HomePage;
