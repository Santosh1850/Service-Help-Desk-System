import React, { useState } from "react";
import { Link } from "react-router-dom";

import Header from "./Header";
import Footer from "./Footer";

import {
    getRequestsByUserName,
    closeRequest
} from "../services/api";


function SearchRequests() {

    const [userName, setUserName] = useState("");
    const [requests, setRequests] = useState([]);
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");


    // Get Request Status
    const getRequestStatus = (request) => {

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


    // Search Requests
    const handleSearch = async (event) => {

        event.preventDefault();

        setErrorMessage("");
        setSuccessMessage("");
        setRequests([]);


        if (!userName.trim()) {

            setErrorMessage(
                "Please enter requester name."
            );

            return;
        }


        try {

            const response =
                await getRequestsByUserName(
                    userName.trim()
                );


            if (!response || response.length === 0) {

                setErrorMessage(
                    "No service requests found."
                );

                return;
            }


            setRequests(response);

        }
        catch (error) {

            setErrorMessage(
                "No service requests found."
            );
        }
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


            // Reload searched requests
            const response =
                await getRequestsByUserName(
                    userName.trim()
                );


            setRequests(response || []);

        }
        catch (error) {

            setErrorMessage(
                "Unable to close service request."
            );
        }
    };


    return (

        <div className="application-container">

            <Header />


            <main className="page-content">

                <section className="search-request-section">


                    <h2>
                        Search Service Requests
                    </h2>


                    <form
                        className="search-form"
                        onSubmit={handleSearch}
                    >

                        <div className="search-form-row">

                            <label htmlFor="userName">
                                Requester Name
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


                        <button
                            type="submit"
                            className="primary-button"
                        >
                            Search
                        </button>

                    </form>


                    {successMessage && (

                        <p className="success-message">
                            {successMessage}
                        </p>

                    )}


                    {errorMessage && (

                        <p className="error-message">
                            {errorMessage}
                        </p>

                    )}


                    {requests.length > 0 && (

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

                                    {requests.map((request) => {

                                        const requestId =
                                            request.requestId ??
                                            request.RequestId;


                                        const status =
                                            getRequestStatus(
                                                request
                                            );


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

                                    })}

                                </tbody>

                            </table>

                        </div>

                    )}


                    <div className="back-link-container">

                        <Link
                            to="/admin"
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


export default SearchRequests;