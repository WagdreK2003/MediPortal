import React from 'react';

const VideoCall = ({ participants }) => {
  return (
    <div>
      <h2>Video Call</h2>
      <ul>
        {participants.map((participant, index) => (
          <li key={index}>{participant.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default VideoCall;
