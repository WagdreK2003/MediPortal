import React from 'react';

const AppointmentDetails = ({ appointment }) => {
  return (
    <div>
      <h2>Appointment Details</h2>
      <p><strong>Date:</strong> {appointment.date}</p>
      <p><strong>Time:</strong> {appointment.time}</p>
      <p><strong>Doctor:</strong> {appointment.doctor}</p>
    </div>
  );
};

export default AppointmentDetails;
