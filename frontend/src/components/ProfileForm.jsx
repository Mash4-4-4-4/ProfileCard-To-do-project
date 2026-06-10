function ProfileForm({
    formData,
    handleChange,
    handleSubmit
}) {
    return (
        <form  onSubmit={handleSubmit}>

            <div className="mb-3">
                <label className="form-label">
                    Profile Photo URL
                </label>

                <input
                    type="text"
                    name="profilePhoto"
                    value={formData.profilePhoto}
                    onChange={handleChange}
                    className="form-control"
                />
            </div>

            <div className="mb-3">
                <label className="form-label">
                    Full Name
                </label>

                <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="form-control"
                />
            </div>

            <div className="mb-3">
                <label className="form-label">
                    Job Title
                </label>

                <input
                    type="text"
                    name="jobTitle"
                    value={formData.jobTitle}
                    onChange={handleChange}
                    className="form-control"
                />
            </div>

            <div className="mb-3">
                <label className="form-label">
                    About
                </label>

                <textarea
                    name="about"
                    value={formData.about}
                    onChange={handleChange}
                    rows="4"
                    className="form-control"
                />
            </div>

            <div className="mb-3">
                <label className="form-label">
                    Phone
                </label>

                <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-control"
                />
            </div>

            <div className="mb-3">
                <label className="form-label">
                    Email
                </label>

                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-control"
                />
            </div>

            <div className="mb-3">
                <label className="form-label">
                    LinkedIn
                </label>

                <input
                    type="text"
                    name="linkedin"
                    value={formData.linkedin}
                    onChange={handleChange}
                    className="form-control"
                />
            </div>

            <div className="mb-3">
                <label className="form-label">
                    GitHub
                </label>

                <input
                    type="text"
                    name="github"
                    value={formData.github}
                    onChange={handleChange}
                    className="form-control"
                />
            </div>

   <button
    type="submit"
    className="btn w-100 py-3 fw-semibold"
    style={{
        background:
            "linear-gradient(135deg,#4f46e5,#7c3aed)",
        color: "white",
        border: "none",
        borderRadius: "12px",
        fontSize: "1rem"
    }}
>
    Save Profile
</button>

        </form>
    );
}

export default ProfileForm;