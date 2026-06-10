import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
    getProfile,
    updateProfile
} from "../services/profileApi";

import ProfileForm from "../components/ProfileForm";

function EditProfilePage() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        profilePhoto: "",
        fullName: "",
        jobTitle: "",
        about: "",
        phone: "",
        email: "",
        linkedin: "",
        github: ""
    });

    useEffect(() => {

        const loadProfile = async () => {
            const data = await getProfile();
            setFormData(data);
        };

        loadProfile();

    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        await updateProfile(formData);

        navigate("/");
    };
return (
    <div
        style={{
            minHeight: "100vh",
            background:
                "linear-gradient(to right,#eef2ff,#f8fafc)",
            padding: "40px"
        }}
    >
        <div
            className="card border-0 shadow-lg mx-auto"
            style={{
                maxWidth: "700px",
                borderRadius: "24px",
                overflow: "hidden"
            }}
        >
            <div
                style={{
                    height: "100px",
                    background:
                        "linear-gradient(135deg,#4f46e5,#7c3aed)"
                }}
            ></div>

            <div className="p-5">

                <h2
                    className="text-center fw-bold mb-4"
                    style={{
                        color: "#4f46e5"
                    }}
                >
                    Edit Profile
                </h2>

                <ProfileForm
                    formData={formData}
                    handleChange={handleChange}
                    handleSubmit={handleSubmit}
                />

            </div>
        </div>
    </div>
);
}

export default EditProfilePage;