// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// const AdminDashboard = () => {
//     const [reservations , setReservations] = useState([]);

//     const fetchData =async()=>{
//        const res = await axios.get('http://localhost:5000/api/reservations');
//        setReservations(res.data);
//     };
//     const handleDelete =async(id)=>{
//         await axios.delete(`http://localhost:5000/api/reservations/${id}`);
//         fetchData();
//     };

//     useEffect(()=>{
//        fetchData();
//     },[]);

//   return (
//     <div>
//       <h2>Reservations</h2>
//       {reservations.map((r)=>(
//         <div key={r._id}>
//             {r.name}-{r.name} at {r.time} for {r.guests} guests
//             <button onClick={()=> handleDelete(r._id)}>Cancel</button>
//         </div>
//       ))}
//     </div>
//   )
// }

// export default AdminDashboard


import React, { useEffect, useState } from 'react';
import axios from 'axios';
 // Make sure this is imported

const AdminDashboard = () => {
  const [reservations, setReservations] = useState([]);

  const fetchData = async () => {
    const res = await axios.get('http://localhost:5000/api/reservations');
    setReservations(res.data);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/reservations/${id}`);
    fetchData();
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="dashboard-container">
      <h2>Reservations</h2>
      {reservations.length === 0 ? (
        <p>No reservations found.</p>
      ) : (
        reservations.map((r) => (
          <div key={r._id} className="reservation-card">
            <p>
              <strong>{r.name}</strong> – {r.date} at {r.time} for {r.guests} guests
            </p>
            <button className="cancel-button" onClick={() => handleDelete(r._id)}>Cancel</button>
          </div>
        ))
      )}
    </div>
  );
};

export default AdminDashboard;



