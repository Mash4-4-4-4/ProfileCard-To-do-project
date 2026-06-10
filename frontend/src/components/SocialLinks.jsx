import { FaGithub, FaLinkedin,FaInstagram } from "react-icons/fa";
function SocialLinks({ profile }) {
    return (
        <div className="d-flex justify-content-center gap-3 ">

            {profile.linkedin && (
                <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-dark"
                >
                    <FaLinkedin/>
                </a>
            )}

            {profile.github && (
                <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                >
                    <FaGithub/>
                </a>
            )}

            {profile.instagram && (
                <a
                    href={profile.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-dark"
                >
                    <FaInstagram/>
                </a>
            )}

        </div>
    );
}

export default SocialLinks;