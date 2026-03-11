import React, { useState, useEffect } from "react";

import {
    BrowserRouter as Router,
    Routes,
    Route,
    Navigate,
    useNavigate
} from "react-router-dom";
import TherapistDashboard from "./components/Therapist/tDashboard";
import UserDashboard from "./components/Patient/pDashboard";
import PatientPlanPage from "./components/Therapist/PatientPlan"; // Corrected Component Name and Path
import Register from "./components/Common/Register";
import Login from "./components/Common/Login";
import Home from "./components/Common/Home";
import AboutUs from "./components/Common/AboutUs";
import NotificationPage from "./components/Therapist/NoftificationPage";
import AppointmentScheduler from "./components/Therapist/AppointmentScheduler";
// import TherapyDashboard from "./components/Supervisor/sDashboard";
import TherapyDashboard from "./components/Supervisor/TherapyDashboard";
import ContactForm from "./components/Common/Contact";




const App = () => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    return (
        <Router>
            <AppRoutes user={user} setUser={setUser} />
        </Router>
    );
};

const AppRoutes = ({ user, setUser }) => {
    const navigate = useNavigate();

    const handleRegister = async (formData) => {
        try {
            const response = await fetch("http://localhost:5000/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await response.json();
            if (response.ok) {
                alert("Registration successful!");
                navigate("/login");
            } else {
                alert(data.error || "Registration failed");
            }
        } catch (error) {
            console.error("Error:", error);
        }
    };

    const handleLogin = async (userData) => {
        localStorage.setItem("user", JSON.stringify(userData));
        setUser(userData);
        const role = userData.role;
        if (role === "therapist") {
            navigate("/therapist-dashboard");
        } else if (role === "patient") {
            navigate("/patient-dashboard");
        } else if (role === "supervisor"){
            navigate("supervisor-dashboard");
        } else {
            navigate("/")
        }
    };

    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register onRegister={handleRegister} />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/aboutus" element={<AboutUs />} />
            <Route path="/contact" element={<ContactForm />} />

            <Route
                path="/patient-dashboard"
                element={user?.role === "patient" ? <UserDashboard /> : <Navigate to="/login" />}
            />
            <Route
                path="/therapist-dashboard"
                element={user?.role === "therapist" ? <TherapistDashboard /> : <Navigate to="/login" />}
            />
            <Route
                path="/supervisor-dashboard"
                element={user?.role === "supervisor" ? <TherapyDashboard /> : <Navigate to="/login" />}
            />
            <Route
                path="/notification/:patientId"
                element={user?.role === "therapist" ? <NotificationPage /> : <Navigate to="/login" />}
            />
            <Route
                path="/patient-plan/:patientId"
                element={user?.role === "therapist" ? <PatientPlanPage /> : <Navigate to="/login" />}
            />
            <Route
                path="/appointments"
                element={user ?.role ==="therapist" ? <AppointmentScheduler /> : <Navigate to="/login" />}
            />
        </Routes>
    );
};

export default App;