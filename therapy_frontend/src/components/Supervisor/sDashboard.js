import React, { useState, useEffect } from "react";
import "./sDashboard.css"; // Import CSS
import Navbar from "../Common/Navbar";

export default function TherapyDashboard1() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [assignedPairs, setAssignedPairs] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState("");
  const [selectedTherapist, setSelectedTherapist] = useState("");
  const [reports, setReports] = useState([]); // Define reports and setReports state

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await fetch("http://localhost:5000/supervisor-reports");
        if (!response.ok) {
          throw new Error("Failed to fetch reports");
        }
        const data = await response.json();
        setReports(data.reports);
      } catch (error) {
        console.error("Error fetching reports:", error);
      }
    };

    fetchReports();
  }, []);

  const toggleDropdown = (id) => {
    setOpenDropdown(openDropdown === id ? null : id);
  };

  const assignPatient = () => {
    if (selectedPatient && selectedTherapist) {
      setAssignedPairs([...assignedPairs, { patient: selectedPatient, therapist: selectedTherapist }]);
      setSelectedPatient("");
      setSelectedTherapist("");
    }
  };

  return (
    <>
      <Navbar />
      <div className="dashboard-container">
        {/* Header Section */}
        <div className="header">
          <h1 className="supervisor-title">Welcome, Supervisor</h1>
        </div>

        {/* Main Content - Stacked Sections */}
        <div className="content">
          {/* Therapists Section */}
          <div className="section">
            <h2 className="section-title">THERAPISTS</h2>
            {["Therapist 1", "Therapist 2", "Therapist 3"].map((therapist, index) => (
              <div key={index} className="item">
                <div className="dropdown-button" onClick={() => toggleDropdown(`therapist${index}`)}>
                  {therapist} ⌄
                </div>
                {openDropdown === `therapist${index}` && (
                  <div className="dropdown-content">
                    <div className="dropdown-item">10:00 AM - 11:00 AM</div>
                    <div className="dropdown-item">2:00 PM - 3:00 PM</div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Assign Patient Section */}
          <div className="section">
            <h2 className="section-title">Assign Patient to Therapist</h2>
            <select className="dropdown-select" value={selectedPatient} onChange={(e) => setSelectedPatient(e.target.value)}>
              <option value="">-- Select Patient --</option>
              {["Patient 1", "Patient 2"].map((patient) => (
                <option key={patient} value={patient}>{patient}</option>
              ))}
            </select>

            <select className="dropdown-select" value={selectedTherapist} onChange={(e) => setSelectedTherapist(e.target.value)}>
              <option value="">-- Select Therapist --</option>
              {["Therapist 1", "Therapist 2", "Therapist 3"].map((therapist) => (
                <option key={therapist} value={therapist}>{therapist}</option>
              ))}
            </select>

            <button className="assign-button" onClick={assignPatient}>
              Assign Patient
            </button>
          </div>

          {/* Assigned Patients Section */}
          <div className="section">
            <h2 className="section-title">Assigned Patients</h2>
            <ul className="assigned-list">
              {assignedPairs.map((pair, index) => (
                <li key={index} className="assigned-item">
                  {pair.patient} → {pair.therapist}
                </li>
              ))}
            </ul>
          </div>

          {/* Reports Received Section */}
          <div className="section">
            <h2 className="section-title">Reports Received</h2>
            <ul className="reports-list">
              {reports.map((report, index) => (
                <li key={index} className="report-item">
                  <p><strong>Therapist ID:</strong> {report.therapist_id}</p>
                  <p><strong>Message:</strong> {report.message}</p>
                  <p><strong>Received At:</strong> {new Date(report.created_at).toLocaleString()}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}