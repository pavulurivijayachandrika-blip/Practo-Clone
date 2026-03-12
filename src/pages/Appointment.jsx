import React, { useState } from 'react';
import './Appointment.css';

function Appointment() {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [doctor, setDoctor] = useState('');

  const handleBooking = () => {
    if (name && date && time && doctor) {
      alert(`Appointment booked!\nDoctor: ${doctor}\nDate: ${date}\nTime: ${time}`);
    } else {
      alert('Please fill all fields!');
    }
  };

  return (
    <div className="appointment-page">
      <div className="appointment-card">
        <h1>Book Appointment</h1>
        <p>Fill the details to book your appointment</p>

        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <select value={doctor} onChange={(e) => setDoctor(e.target.value)}>
          <option value="">Select Doctor</option>
          <option value="Dr. Arjun Sharma">Dr. Arjun Sharma - Cardiologist</option>
          <option value="Dr. Priya Reddy">Dr. Priya Reddy - Dentist</option>
          <option value="Dr. Ravi Kumar">Dr. Ravi Kumar - Neurologist</option>
          <option value="Dr. Sneha Patel">Dr. Sneha Patel - Pediatrician</option>
          <option value="Dr. Vikram Nair">Dr. Vikram Nair - Orthopedic</option>
          <option value="Dr. Ananya Singh">Dr. Ananya Singh - Eye Specialist</option>
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <select value={time} onChange={(e) => setTime(e.target.value)}>
          <option value="">Select Time Slot</option>
          <option value="10:00 AM">10:00 AM</option>
          <option value="10:30 AM">10:30 AM</option>
          <option value="11:00 AM">11:00 AM</option>
          <option value="11:30 AM">11:30 AM</option>
          <option value="02:00 PM">02:00 PM</option>
          <option value="02:30 PM">02:30 PM</option>
          <option value="03:00 PM">03:00 PM</option>
          <option value="03:30 PM">03:30 PM</option>
        </select>

        <button onClick={handleBooking}>Confirm Booking</button>
      </div>
    </div>
  );
}

export default Appointment;