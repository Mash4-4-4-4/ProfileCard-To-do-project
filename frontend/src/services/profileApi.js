const API_URL = "http://localhost:3000/api/profile";

export const getProfile = async () => {
    const response = await fetch(API_URL);

    const data = await response.json();

    return data;
};

export const updateProfile = async (profileData) => {
    const response = await fetch(API_URL, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(profileData)
    });

    return await response.json();
};