import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProfile } from "../services/profileApi";
import ProfileCard from "../components/ProfileCard";

function ProfilePage() {

    const [profile, setProfile] = useState(null);

    useEffect(() => {

        const fetchProfile = async () => {
            const data = await getProfile();
            setProfile(data);
        };

        fetchProfile();

    }, []);

    if (!profile) {
        return <h1>Loading...</h1>;
    }

    return (
        <div
    style={{
        minHeight: "100vh",
        background:
            "linear-gradient(to right,#eef2ff,#f8fafc)",
        padding: "40px"
    }}
>
        <div>

            <ProfileCard profile={profile} />

            <br />
</div>
</div>

    );
}

export default ProfilePage;