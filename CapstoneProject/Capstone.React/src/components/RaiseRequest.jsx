import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Header from "./Header";
import Footer from "./Footer";
import { createRequest } from "../services/api";

function RaiseRequest({ user }) {
    const [description, setDescription] = useState("");
    const [details, setDetails] = useState("");
    const [message, setMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const navigate = useNavigate();

    const userName = user.userName || user.UserName;

    const handleSubmit = async (event) => {
        event.preventDefault();

        setMessage("");
        setErrorMessage("");

        if (!description.trim() || !details.trim()) {
            setErrorMessage(
                "Description and Details are required."
            );
            return;
        }

        const newRequest = {
            description: description.trim(),
            details: details.trim(),
            raisedBy: userName
        };

        try {
            const createdRequest =
                await createRequest(newRequest);

            const requestId =
                createdRequest.requestId ??
                createdRequest.RequestId;

            setMessage(
                `Request Added Successfully. Your Request ID is ${requestId}.`
            );

            setDescription("");
            setDetails("");
        } catch (error) {
            setErrorMessage(
                "Unable to create service request."
            );
        }
    };

    return (
        <div className="application-container">

            <Header />

            <main className="page-content">

                <section className="raise-request-section">

                    <h2>
                        Welcome {userName}
                    </h2>

                    <h3>
                        Raise New Request
                    </h3>

                    <form
                        className="request-form"
                        onSubmit={handleSubmit}
                    >

                        <div className="form-row">
                            <label htmlFor="description">
                                Description
                            </label>

                            <input
                                id="description"
                                type="text"
                                value={description}
                                onChange={(event) =>
                                    setDescription(
                                        event.target.value
                                    )
                                }
                            />
                        </div>

                        <div className="form-row">
                            <label htmlFor="details">
                                Details
                            </label>

                            <textarea
                                id="details"
                                value={details}
                                onChange={(event) =>
                                    setDetails(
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

                        {message && (
                            <p className="success-message">
                                {message}
                            </p>
                        )}

                        <div className="form-action">
                            <button
                                type="submit"
                                className="primary-button"
                            >
                                Save
                            </button>
                        </div>

                    </form>

                    <div className="back-link-container">
                        <Link
                            to="/user"
                            className="navigation-link"
                        >
                            Back to List
                        </Link>
                    </div>

                </section>

            </main>

            <Footer />

        </div>
    );
}

export default RaiseRequest;