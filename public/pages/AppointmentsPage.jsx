import React from 'react';
import AppointmentList from '../components/Appointment/AppointmentList';

const AppointmentsPage = ({ appointments }) => {
  return (
    <div>
      <h1>Appointments</h1>
      <AppointmentList appointments={appointments} />
    </div>
  );
};

export default AppointmentsPage;
