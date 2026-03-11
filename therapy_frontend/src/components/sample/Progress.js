import React, { useState, useEffect } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:5000");

const SupervisorDashboard = () => {
  const [progressData, setProgressData] = useState([]);

  useEffect(() => {
    // Fetch initial progress data
    fetch("http://localhost:5000/api/get-progress")
      .then((response) => response.json())
      .then((data) => setProgressData(data))
      .catch((error) => console.error("Error fetching progress:", error));

    // Listen for real-time updates
    socket.on("progress_updated", (data) => {
      setProgressData((prev) =>
        prev.map((entry) =>
          entry.video_id === data.video_id && entry.user_id === data.user_id
            ? { ...entry, progress: data.progress }
            : entry
        )
      );
    });

    return () => {
      socket.off("progress_updated"); // Clean up event listener
    };
  }, []);

  return (
    <div>
      <h1>Supervisor Dashboard</h1>
      <table>
        <thead>
          <tr>
            <th>User ID</th>
            <th>Video ID</th>
            <th>Progress</th>
          </tr>
        </thead>
        <tbody>
          {progressData.map((entry) => (
            <tr key={`${entry.user_id}-${entry.video_id}`}>
              <td>{entry.user_id}</td>
              <td>{entry.video_id}</td>
              <td>{Math.round(entry.progress)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SupervisorDashboard;
