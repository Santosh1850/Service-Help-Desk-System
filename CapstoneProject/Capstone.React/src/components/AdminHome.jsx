import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Header from "./Header";
import Footer from "./Footer";

import {
    getAllRequests,
    closeRequest
} from "../services/api";


function AdminHome({ user, onLogout }) {

    const [requests, setRequests] = useState([]);
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const navigate = useNavigate();


    // Load all service requests
    const loadRequests = async () => {

        try {

            setErrorMessage("");

            const response = await getAllRequests();

            setRequests(response || []);

        } catch (error) {

            setRequests([]);

            if (error.response?.status === 404) {

                setErrorMessage(
                    "No service requests found."
                );

            } else {

                setErrorMessage(
                    "Unable to load service requests."
                );
            }
        }
    };


    useEffect(() => {

        loadRequests();

    }, []);


    // Get Request Status
    const getRequestStatus = (request) => {

        // First try navigation property
        const statusObject =
            request.status ??
            request.Status;

        if (statusObject) {

            const description =
                statusObject.description ??
                statusObject.Description;

            if (description) {
                return description;
            }
        }


        // If only ReqStatus is available
        const statusId =
            request.reqStatus ??
            request.ReqStatus;

        if (statusId === 1) {
            return "New";
        }

        if (statusId === 2) {
            return "Closed";
        }

        return "";
    };


    // Close Request
    const handleCloseRequest = async (requestId) => {

        const confirmed = window.confirm(
            "Are you sure you want to close this request?"
        );

        if (!confirmed) {
            return;
        }


        try {

            setErrorMessage("");
            setSuccessMessage("");

            await closeRequest(requestId);

            setSuccessMessage(
                "Service request closed successfully."
            );

            // Reload requests
            await loadRequests();

        } catch (error) {

            setErrorMessage(
                "Unable to close service request."
            );
        }
    };


    // Logout
    const handleLogout = () => {

        onLogout();

        navigate("/");
    };


    return (

        <div className="application-container">

            <Header />


            <main className="page-content">

                <section className="admin-home">


                    {/* Admin Heading */}
                    <div className="admin-heading">

                        <h2>

                            Welcome{" "}

                            {
                                user?.userName ||
                                user?.UserName ||
                                "Admin"
                            }

                        </h2>


                        <button
                            type="button"
                            className="logout-button"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>

                    </div>


                    {/* Search Requests */}
                    <div className="page-links">

                        <Link
                            to="/search-requests"
                            className="navigation-link"
                        >
                            Search Requests
                        </Link>

                    </div>


                    {/* Success Message */}
                    {successMessage && (

                        <p className="success-message">
                            {successMessage}
                        </p>

                    )}


                    {/* Error Message */}
                    {errorMessage && (

                        <p className="error-message">
                            {errorMessage}
                        </p>

                    )}


                    <h3>
                        Service Requests
                    </h3>


                    {/* Request Table */}
                    <div className="request-table-container">

                        <table className="request-table">

                            <thead>

                                <tr>

                                    <th>
                                        Request ID
                                    </th>

                                    <th>
                                        Description
                                    </th>

                                    <th>
                                        Requested By
                                    </th>

                                    <th>
                                        Creation Date
                                    </th>

                                    <th>
                                        Request Status
                                    </th>

                                    <th>
                                        Action
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {requests.length === 0 ? (

                                    <tr>

                                        <td colSpan="6">
                                            No service requests found.
                                        </td>

                                    </tr>

                                ) : (

                                    requests.map((request) => {

                                        const requestId =
                                            request.requestId ??
                                            request.RequestId;


                                        const status =
                                            getRequestStatus(request);


                                        return (

                                            <tr
                                                key={requestId}
                                            >

                                                <td>
                                                    {requestId}
                                                </td>


                                                <td>
                                                    {
                                                        request.description ??
                                                        request.Description
                                                    }
                                                </td>


                                                <td>
                                                    {
                                                        request.raisedBy ??
                                                        request.RaisedBy
                                                    }
                                                </td>


                                                <td>

                                                    {
                                                        (
                                                            request.raisedOn ??
                                                            request.RaisedOn
                                                        )
                                                            ? new Date(
                                                                request.raisedOn ??
                                                                request.RaisedOn
                                                            ).toLocaleString()
                                                            : ""
                                                    }

                                                </td>


                                                <td>
                                                    {status}
                                                </td>


                                                {/* Action */}
                                                <td>

                                                    {status.toLowerCase() ===
                                                        "new" && (

                                                            <button
                                                                type="button"
                                                                className="action-button"
                                                                onClick={() =>
                                                                    handleCloseRequest(
                                                                        requestId
                                                                    )
                                                                }
                                                            >
                                                                Close Request
                                                            </button>

                                                        )}

                                                </td>

                                            </tr>

                                        );

                                    })

                                )}

                            </tbody>

                        </table>

                    </div>

                </section>

            </main>


            <Footer />

        </div>
    );
}


export default AdminHome;