import React, { useState, useEffect } from "react";
import axios from "axios";

const AppointmentScheduler = () => {
  const [appointments, setAppointments] = useState([]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetchAppointments();
  }, []);

  // 🔹 Fetch Appointments
  const fetchAppointments = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:5000/appointments", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAppointments(response.data.appointments);
    } catch (error) {
      console.error("Error fetching appointments:", error);
    }
  };

  // 🔹 Create Appointment
  const createAppointment = async () => {
    if (!date || !time || !reason) {
      setStatus("⚠️ Please fill all fields.");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:5000/appointments",
        { user_id: 1, date, time, reason },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setStatus("✅ Appointment created successfully!");
      fetchAppointments();
    } catch (error) {
      setStatus("❌ Error creating appointment.");
      console.error(error);
    }
  };

  // 🔹 Delete Appointment
  const deleteAppointment = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5000/appointments/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchAppointments();
    } catch (error) {
      console.error("Error deleting appointment:", error);
    }
  };

  return (
    <div>
      <h2>📅 Appointment Scheduler</h2>

      {/* Appointment Form */}
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
      <textarea placeholder="Reason" value={reason} onChange={(e) => setReason(e.target.value)} />
      <button onClick={createAppointment}>➕ Schedule</button>
      {status && <p>{status}</p>}

      {/* Appointments List */}
      <h3>Scheduled Appointments</h3>
      <ul>
        {appointments.map((appt) => (
          <li key={appt.id}>
            {appt.date} at {appt.time} - {appt.reason}{" "}
            <button onClick={() => deleteAppointment(appt.id)}>🗑️ Cancel</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AppointmentScheduler;
