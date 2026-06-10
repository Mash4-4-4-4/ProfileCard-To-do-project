import SocialLinks from "./SocialLinks";
import { Link } from "react-router-dom";
import {
 FaPhone,
 FaEnvelope,
 FaGithub,
 FaLinkedin
} from "react-icons/fa";
function ProfileCard({ profile }) {
    return (
        <div className="container mt-5">
            
<div
    className="card shadow-lg p-4 mx-auto border-0 position-relative"
    style={{
        maxWidth: "500px",
        borderRadius: "20px"
    }}
>
    <Link
    to="/edit"
    className="position-absolute top-0 end-0 m-3"
>
    <button
        className="btn btn-sm"
       style={{
 background:"#fff",
 color:"#4f46e5",
 borderRadius:"50px"
}}
    >
        ✏️ Edit
    </button>
</Link>

<div
    style={{
        height: "140px",
        background:
            "linear-gradient(135deg,#4f46e5,#7c3aed)",
        margin: "-24px -24px 0 -24px"
    }}
></div>
                <div className="text-center">

                    <img
    src={profile.profilePhoto}
    alt="Profile"
    className="rounded-circle border border-4 border-white shadow"
    style={{
        width: "160px",
        height: "160px",
        objectFit: "cover",
        marginTop: "-80px"
    }}
/>

                    <h2>{profile.fullName}</h2>

                    <h5 className="text-secondary">
                        {profile.jobTitle}
                    </h5>

                </div>

<hr className="my-4" />
                <p>
                    <strong>About:</strong>
                    <br />
                    {profile.about}
                </p>

                <p>
                    <strong>Phone:</strong> {profile.phone}
                </p>

                <p>
                    <strong>Email:</strong> {profile.email}
                </p>

<hr className="my-4" />
                <div className="d-flex justify-content-center gap-3 mt-4 mb-4">

    <a
        href={`tel:${profile.phone}`}
        className="btn px-4 py-2"
        style={{
            background: "#10b981",
            color: "white",
            borderRadius: "12px",
            border: "none",
            fontWeight: "600"
        }}
    >
        <FaPhone/>
    </a>

    <a
        href={`mailto:${profile.email}`}
        className="btn px-4 py-2"
        style={{
            background: "#3b82f6",
            color: "white",
            borderRadius: "12px",
            border: "none",
            fontWeight: "600"
        }}
    >
       <FaEnvelope/>
    </a>

</div>
                <SocialLinks profile={profile} />

            </div>
            
        </div>
    );
}

export default ProfileCard;