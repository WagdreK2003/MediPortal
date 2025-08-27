import React from 'react';
import VideoList from '../components/Video/VideoList';

const VideoPage = ({ videos, onSelectVideo }) => {
  return (
    <div>
      <h1>Videos</h1>
      <VideoList videos={videos} onSelectVideo={onSelectVideo} />
    </div>
  );
};

export default VideoPage;
