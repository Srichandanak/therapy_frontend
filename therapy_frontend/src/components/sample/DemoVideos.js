import React, { useState, useEffect } from 'react';

function SpeechTherapyDemo() {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    // Fetch videos from the Flask backend (assuming Flask is running at http://localhost:5000)
    fetch('http://localhost:5000/api/videos')
      .then(response => response.json())
      .then(data => setVideos(data))
      .catch(error => console.error('Error fetching video data:', error));
  }, []);
  
  return (
    <div>
      <h1>Speech Therapy Demo Videos</h1>
      {videos.length > 0 ? (
        videos.map((video) => (
          <div key={video.id}>
            <h2>{video.title}</h2>
            <p>{video.description}</p>
            <iframe 
              width="560" 
              height="315" 
              src={video.url}  // Video URL from the backend
              title={video.title} 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen>
            </iframe>
          </div>
        ))
      ) : (
        <p>Loading videos...</p>
      )}
    </div>
  );
}

export default SpeechTherapyDemo;