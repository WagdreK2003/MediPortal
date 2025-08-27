import React from 'react';

const AppointmentForm = ({ onSubmit }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const appointment = {
      date: formData.get('date'),
      time: formData.get('time'),
      doctor: formData.get('doctor'),
    };
    onSubmit(appointment);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Date:
        <input type="date" name="date" required />
      </label>
      <label>
        Time:
        <input type="time" name="time" required />
      </label>
      <label>
        Doctor:
        <input type="text" name="doctor" required />
      </label>
      <button type="submit">Submit</button>
    </form>
  );
};

export default AppointmentForm;
