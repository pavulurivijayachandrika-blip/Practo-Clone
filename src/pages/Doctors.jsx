import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Doctors.css';

const doctorsData = [
  { id: 1, name: "Dr. Arjun Sharma", specialization: "Cardiologist", experience: "10 years", rating: 4.8, fee: 500, image: "https://via.placeholder.com/120" },
  { id: 2, name: "Dr. Priya Reddy", specialization: "Dentist", experience: "7 years", rating: 4.5, fee: 300, image: "https://via.placeholder.com/120" },
  { id: 3, name: "Dr. Ravi Kumar", specialization: "Neurologist", experience: "12 years", rating: 4.9, fee: 700, image: "https://via.placeholder.com/120" },
  { id: 4, name: "Dr. Sneha Patel", specialization: "Pediatrician", experience: "8 years", rating: 4.7, fee: 400, image: "https://via.placeholder.com/120" },
  { id: 5, name: "Dr. Vikram Nair", specialization: "Orthopedic", experience: "15 years", rating: 4.6, fee: 600, image: "https://via.placeholder.com/120" },
  { id: 6, name: "Dr. Ananya Singh", specialization: "Eye Specialist", experience: "9 years", rating: 4.8, fee: 450, image: "https://via.placeholder.com/120" },
];

function Doctors() {
  const navigate = useNavigate();

  return (
    <div className="doctors-page">
      <h1>Find Doctors</h1>
      <div className="doctors-grid">
        {doctorsData.map((doctor) => (
          <div className="doctor-card" key={doctor.id}>
            <img src={doctor.image} alt={doctor.name} />
            <h2>{doctor.name}</h2>
            <p className="specialization">{doctor.specialization}</p>
            <p>⭐ {doctor.rating} | 🏥 {doctor.experience}</p>
            <p className="fee">Consultation Fee: ₹{doctor.fee}</p>
            <button
              className="book-btn"
              onClick={() => navigate('/appointment')}
            >
              Book Appointment
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Doctors;