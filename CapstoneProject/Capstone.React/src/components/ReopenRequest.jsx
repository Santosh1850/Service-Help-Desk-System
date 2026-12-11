import React, { useEffect, useState } from "react";
import {
    Link,
    useNavigate,
    useParams
} from "react-router-dom";

import Header from "./Header";
import Footer from "./Footer";
import {
    getRequestById,
    reopenRequest
} from "../services/api";

function ReopenRequest() {
    const { requestId } = useParams();

    const [request, setRequest] = useState(null);
    const [justification, setJustification] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        const loadRequest = async () => {
            try {
                setErrorMessage("");

                const response =
                    await getRequestById(requestId);

                setRequest(response);

                setJustification(
                    response.justification ??
                    response.Justification ??
                    ""
                );
            } catch (error) {
                setErrorMessage(
                    "Unable to retrieve service request."
                );
            }
        };

        loadRequest();
    }, [requestId]);

    const getValue = (lowerCaseName, upperCaseName) => {
        return (
            request?.[lowerCaseName] ??
            request?.[upperCaseName] ??
            ""
        );
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setErrorMessage("");
        setSuccessMessage("");

        if (!justification.trim()) {
            setErrorMessage(
                "Justification is required."
            );
            return;
        }

        try {
            const updatedRequest = {
                ...request,
                justification:
                    justification.trim()
            };

            await reopenRequest(updatedRequest);

            setSuccessMessage(
                "Service request re-opened successfully."
            );

            setTimeout(() => {
                navigate("/user");
            }, 1000);
        } catch (error) {
            setErrorMessage(
                "Unable to re-open service request."
            );
        }
    };

    if (!request) {
        return (
            <div className="application-container">

                <Header />

                <main className="page-content">

                    {errorMessage ? (
                        <p className="error-message">
                            {errorMessage}
                        </p>
                    ) : (
                        <p>
                            Loading request details...
                        </p>
                    )}

                </main>

                <Footer />

            </div>
        );
    }

    return (
        <div className="application-container">

            <Header />

            <main className="page-content">

                <section className="reopen-request-section">

                    <h2>
                        Re-Open Service Request
                    </h2>

                    <form onSubmit={handleSubmit}>

                        {/*<div className="reopen-form-row">*/}

                        {/*    <label>*/}
                        {/*        Request ID*/}
                        {/*    </label>*/}

                        {/*    <input*/}
                        {/*        type="text"*/}
                        {/*        value={getValue(*/}
                        {/*            "requestId",*/}
                        {/*            "RequestId"*/}
                        {/*        )}*/}
                        {/*        readOnly*/}
                        {/*    />*/}

                        {/*</div>*/}

                        <div className="reopen-form-row">

                            <label>
                                Description
                            </label>

                            <input
                                type="text"
                                value={getValue(
                                    "description",
                                    "Description"
                                )}
                                readOnly
                            />

                        </div>

                        <div className="reopen-form-row">

                            <label>
                                Details
                            </label>

                            <textarea
                                value={getValue(
                                    "details",
                                    "Details"
                                )}
                                readOnly
                            />

                        </div>

                        <div className="reopen-form-row">

                            <label>
                                Creation Date
                            </label>

                            <input
                                type="text"
                                value={
                                    getValue(
                                        "raisedOn",
                                        "RaisedOn"
                                    )
                                        ? new Date(
                                            getValue(
                                                "raisedOn",
                                                "RaisedOn"
                                            )
                                        ).toLocaleString()
                                        : ""
                                }
                                readOnly
                            />

                        </div>

                        <div className="reopen-form-row">

                            <label htmlFor="justification">
                                Justification
                            </label>

                            <textarea
                                id="justification"
                                value={justification}
                                onChange={(event) =>
                                    setJustification(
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

                        {successMessage && (
                            <p className="success-message">
                                {successMessage}
                            </p>
                        )}

                        <div className="reopen-form-action">

                            <button
                                type="submit"
                                className="primary-button"
                            >
                                Re-Open Request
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

export default ReopenRequest;

