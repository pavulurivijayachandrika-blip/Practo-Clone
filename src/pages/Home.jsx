import React from 'react';
import './Home.css';

function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <div className="hero">
        <h1>Your Health, Our Priority</h1>
        <p>Find the best doctors near you</p>
        <div className="search-bar">
          <input type="text" placeholder="Search doctors, specializations..." />
          <button>Search</button>
        </div>
      </div>

      {/* Categories Section */}
      <div className="categories">
        <h2>Find by Category</h2>
        <div className="category-cards">
          <div className="category-card">🦷 Dentist</div>
          <div className="category-card">❤️ Cardiologist</div>
          <div className="category-card">🧠 Neurologist</div>
          <div className="category-card">👶 Pediatrician</div>
          <div className="category-card">👁️ Eye Specialist</div>
          <div className="category-card">🦴 Orthopedic</div>
        </div>
      </div>

    </div>
  );
}

export default Home;