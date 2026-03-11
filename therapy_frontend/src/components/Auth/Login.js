const handleLogin = async (event) => {
    event.preventDefault();
    // ...existing code...
    try {
        const response = await fetch("http://127.0.0.1:5000/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email, password, role }),
        });

        const data = await response.json();
        console.log("🟢 Login Response:", data);

        if (response.ok) {
            localStorage.setItem("token", data.token);
            localStorage.setItem("therapistId", data.user.id);
            console.log("Token and therapistId set in local storage:", data.token, data.user.id);

            if (data.user.role === 'therapist') {
                navigate("/therapist-dashboard");
            } else {
                navigate("/dashboard");
            }
        } else {
            setError(data.message);
        }
    } catch (error) {
        console.error("Error logging in:", error);
        setError("Failed to log in. Please try again.");
    }
};
