export const refreshToken = async () => {
    const token = localStorage.getItem("token");
    try {
        const response = await fetch("http://127.0.0.1:5000/refresh-token", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error("Failed to refresh token");
        }

        const data = await response.json();
        localStorage.setItem("token", data.token);
        console.log("Token refreshed:", data.token);
        return data.token;
    } catch (error) {
        console.error("Error refreshing token:", error);
        return null;
    }
};
