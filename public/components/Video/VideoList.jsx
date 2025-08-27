import React from 'react';

const VideoList = ({ videos, onSelectVideo }) => {
  return (
    <div>
      <h2>Video List</h2>
      <ul>
        {videos.map((video, index) => (
          <li key={index} onClick={() => onSelectVideo(video)}>
            {video.title}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default VideoList;
