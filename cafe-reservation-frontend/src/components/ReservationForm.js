// import React, { useState } from 'react';
// import axios from 'axios';

// const ReservationForm = () => {
//     const [formData , setFormData] = useState({
//         name:'', email:'', phone:'', date:'', time:'', guests: 1
//  });

//  const handleChange =(e)=>{
//     setFormData({...formData,[e.target.name]: e.target.value});
// };

// const handleSubmit = async(e)=>{
//     e.preventDefault();
//     await axios.post('http://localhost:5000/api/reservations', formData);
//     alert('reservation successfull');
// };

//   return (
//    <form onSubmit={handleSubmit}>
//     <input name='name' placeholder='Name' onChange={handleChange} required/>
//     <input name='email' placeholder='Email' onChange={handleChange} required/>
//     <input name='phone' placeholder='Phone' onChange={handleChange} required/>
//     <input name='date' placeholder=' Date' onChange={handleChange} required/>
//     <input name='time' placeholder='Time' onChange={handleChange} required/>
//     <input name='guests' placeholder='Guests' onChange={handleChange} required/>
//     <button type='submit'>Reserve</button>
//    </form>
//   )
// }

// export default ReservationForm


import React, { useState } from 'react';
import axios from 'axios';

const ReservationForm = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', date: '', time: '', guests: 1
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/reservations', formData);
    alert('Reservation successful!');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 style={{ textAlign: 'center', marginBottom: '1rem', color: '#4f46e5' }}>
        Reservation Form
      </h2>
      <input name='name' placeholder='Name' onChange={handleChange} required />
      <input name='email' type='email' placeholder='Email' onChange={handleChange} required />
      <input name='phone' placeholder='Phone' onChange={handleChange} required />
      <input name='date' type='date' onChange={handleChange} required />
      <input name='time' type='time' onChange={handleChange} required />
      <input name='guests' type='number' placeholder='Guests' onChange={handleChange} required />
      <button type='submit'>Reserve</button>
    </form>
  );
};

export default ReservationForm;



