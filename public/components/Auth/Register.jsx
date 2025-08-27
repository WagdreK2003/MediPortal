import React from 'react';

const Register = ({ onRegister }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const user = {
      username: formData.get('username'),
      password: formData.get('password'),
      email: formData.get('email'),
    };
    onRegister(user);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Username:
        <input type="text" name="username" required />
      </label>
      <label>
        Password:
        <input type="password" name="password" required />
      </label>
      <label>
        Email:
        <input type="email" name="email" required />
      </label>
      <button type="submit">Register</button>
    </form>
  );
};

export default Register;
