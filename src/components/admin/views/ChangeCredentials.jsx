import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../services/api";

const ChangeCredentials = () => {
    const [form, setForm] = useState({
        oldPassword: "",
        newPassword: ""
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await api.put("/auth/update-credentials", {
                currentPassword: form.oldPassword,
                newPassword: form.newPassword
            });

            alert("Credentials updated successfully! Please log in again.");
            navigate("/admin/login");

        } catch (error) {
            if (error.response?.status === 401) {
                alert("Session expired. Please log in again.");
                navigate("/admin/login");
                return;
            }

            const message = error.response?.data?.message || "Failed to update credentials";
            alert(message);
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow">
                        <div className="card-header bg-primary text-white">
                            <h4 className="mb-0">Change Credentials</h4>
                        </div>
                        <div className="card-body">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">Current Password</label>
                                    <input
                                        name="oldPassword"
                                        type="password"
                                        placeholder="Current Password"
                                        value={form.oldPassword}
                                        onChange={handleChange}
                                        autoComplete="current-password"
                                        className="form-control"
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">New Password</label>
                                    <input
                                        name="newPassword"
                                        type="password"
                                        placeholder="New Password"
                                        value={form.newPassword}
                                        onChange={handleChange}
                                        autoComplete="new-password"
                                        className="form-control"
                                    />
                                </div>
                                <button type="submit" className="btn btn-primary w-100">
                                    Update Credentials
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChangeCredentials;