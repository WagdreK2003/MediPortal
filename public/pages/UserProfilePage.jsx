import React from 'react';
import UserProfile from '../components/User/UserProfile';

const UserProfilePage = ({ user }) => {
  return (
    <div>
      <h1>User Profile</h1>
      <UserProfile user={user} />
    </div>
  );
};

export default UserProfilePage;
