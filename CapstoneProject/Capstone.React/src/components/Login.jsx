import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import Header from "./Header";
import Footer from "./Footer";
import { authenticateUser } from "../services/api";

function Login({ setUser }) {
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();

        setErrorMessage("");

        if (!userName.trim() || !password.trim()) {
            setErrorMessage(
                "Please enter username and password."
            );
            return;
        }

        try {
            const authenticatedUser =
                await authenticateUser(
                    userName,
                    password
                );

            if (!authenticatedUser) {
                setErrorMessage(
                    "Invalid username or password."
                );
                return;
            }

            setUser(authenticatedUser);

            const roleName =
                authenticatedUser.role?.roleName ||
                authenticatedUser.role?.RoleName;

            if (
                roleName?.toLowerCase() === "admin"
            ) {
                navigate("/admin");
            } else {
                navigate("/user");
            }
        } catch (error) {
            setErrorMessage(
                "Invalid username or password."
            );
        }
    };

    return (
        <div className="application-container">

            <Header />

            <main className="login-content">

                <section className="login-box">

                    <h2>USER LOGIN</h2>

                    <form onSubmit={handleSubmit}>

                        <div className="login-form-row">
                            <label htmlFor="userName">
                                Username
                            </label>

                            <input
                                id="userName"
                                type="text"
                                value={userName}
                                onChange={(event) =>
                                    setUserName(
                                        event.target.value
                                    )
                                }
                            />
                        </div>

                        <div className="login-form-row">
                            <label htmlFor="password">
                                Password
                            </label>

                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(event) =>
                                    setPassword(
                                        event.target.value
                                    )
                                }
                            />
                        </div>

                        {errorMessage && (
                            <p className="error-message">
                                {errorMessage}
                            </p>
                        )}

                        <div className="login-button-container">
                            <button
                                type="submit"
                                className="login-button"
                            >
                                LOGIN
                            </button>
                        </div>

                    </form>

                </section>

            </main>

            <Footer />

        </div>
    );
}

export default Login;