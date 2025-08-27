import React from 'react';

const AppointmentList = ({ appointments }) => {
  return (
    <div>
      <h2>Appointments</h2>
      <ul>
        {appointments.map((appointment, index) => (
          <li key={index}>
            {appointment.date} - {appointment.time} with {appointment.doctor}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AppointmentList;
