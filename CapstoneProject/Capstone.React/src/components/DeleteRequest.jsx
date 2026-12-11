import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import Header from "./Header";
import Footer from "./Footer";
import {
    getRequestById,
    deleteRequest
} from "../services/api";

function DeleteRequest() {
    const { requestId } = useParams();
    const navigate = useNavigate();

    const [request, setRequest] = useState(null);
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    useEffect(() => {
        const loadRequest = async () => {
            try {
                setErrorMessage("");

                const response = await getRequestById(requestId);

                setRequest(response);
            } catch (error) {
                setErrorMessage(
                    "Unable to load the service request."
                );
            }
        };

        loadRequest();
    }, [requestId]);

    const getDescription = () => {
        return request?.description ?? request?.Description ?? "";
    };

    const getDetails = () => {
        return request?.details ?? request?.Details ?? "";
    };

    const getRaisedOn = () => {
        return request?.raisedOn ?? request?.RaisedOn ?? "";
    };

    const handleDelete = async () => {
        try {
            setErrorMessage("");

            await deleteRequest(requestId);

            setSuccessMessage(
                "Service request deleted successfully."
            );
        } catch (error) {
            setErrorMessage(
                "Unable to delete the service request."
            );
        }
    };

    if (successMessage) {
        return (
            <div className="application-container">

                <Header />

                <main className="page-content">

                    <section className="delete-request-page">

                        <p className="success-message">
                            {successMessage}
                        </p>

                        <Link
                            to="/user"
                            className="navigation-link"
                        >
                            Back to List
                        </Link>

                    </section>

                </main>

                <Footer />

            </div>
        );
    }

    return (
        <div className="application-container">

            <Header />

            <main className="page-content">

                <section className="delete-request-page">

                    <h2>
                        Are you sure you want to delete this?
                    </h2>

                    {errorMessage && (
                        <p className="error-message">
                            {errorMessage}
                        </p>
                    )}

                    {request && (
                        <div className="request-table-container">

                            <table className="request-table">

                                <thead>
                                    <tr>
                                        <th>Description</th>
                                        <th>Details</th>
                                        <th>Creation Date</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    <tr>
                                        <td>
                                            {getDescription()}
                                        </td>

                                        <td>
                                            {getDetails()}
                                        </td>

                                        <td>
                                            {getRaisedOn()
                                                ? new Date(
                                                    getRaisedOn()
                                                ).toLocaleString()
                                                : ""}
                                        </td>
                                    </tr>
                                </tbody>

                            </table>

                        </div>
                    )}

                    <div className="form-actions">

                        <button
                            type="button"
                            className="delete-button"
                            onClick={handleDelete}
                            disabled={!request}
                        >
                            Delete Request
                        </button>

                    </div>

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

export default DeleteRequest;