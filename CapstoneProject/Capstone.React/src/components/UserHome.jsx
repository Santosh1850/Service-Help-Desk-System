import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Header from "./Header";
import Footer from "./Footer";

import {
    getRequestsByUserName
} from "../services/api";


function UserHome({ user, onLogout }) {

    const [requests, setRequests] = useState([]);
    const [errorMessage, setErrorMessage] = useState("");


    const loadRequests = async () => {

        try {

            setErrorMessage("");

            const response = await getRequestsByUserName(
                user.userName || user.UserName
            );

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


    const getRequestId = (request) => {

        return request.requestId ??
            request.RequestId;
    };


    const getDescription = (request) => {

        return request.description ??
            request.Description;
    };


    const getRaisedOn = (request) => {

        return request.raisedOn ??
            request.RaisedOn;
    };


    const getRequestStatus = (request) => {

        const status =
            request.status ??
            request.Status;


        if (status) {

            return status.description ??
                status.Description ??
                "";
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


    return (

        <div className="application-container">

            <Header />


            <main className="page-content">

                <section className="user-home">


                    {/* Welcome + Logout */}

                    <div className="admin-heading">

                        <h2>
                            Welcome{" "}
                            {user.userName ||
                                user.UserName}
                        </h2>


                        <button
                            type="button"
                            className="logout-button"
                            onClick={onLogout}
                        >
                            Logout
                        </button>

                    </div>


                    {/* Raise New Request */}

                    <div className="page-links">

                        <Link
                            to="/raise-request"
                            className="navigation-link"
                        >
                            Raise New Request
                        </Link>

                    </div>


                    <h3>
                        Service Requests
                    </h3>


                    {errorMessage && (

                        <p className="status-message">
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
                                            getRequestId(
                                                request
                                            );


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
                                                    {getDescription(
                                                        request
                                                    )}
                                                </td>


                                                <td>

                                                    {getRaisedOn(
                                                        request
                                                    )
                                                        ? new Date(
                                                            getRaisedOn(
                                                                request
                                                            )
                                                        ).toLocaleString()
                                                        : ""}

                                                </td>


                                                <td>
                                                    {status}
                                                </td>


                                                <td>


                                                    {status.toLowerCase() ===
                                                        "closed" && (

                                                            <Link
                                                                to={`/reopen-request/${requestId}`}
                                                                className="action-link"
                                                            >
                                                                Re-Open Request
                                                            </Link>

                                                        )}


                                                    {status.toLowerCase() !==
                                                        "closed" && (

                                                            <Link
                                                                to={`/delete-request/${requestId}`}
                                                                className="delete-link"
                                                            >
                                                                Delete Request
                                                            </Link>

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
                            to="/"
                            onClick={onLogout}
                            className="navigation-link"
                        >
                            Back to Login
                        </Link>

                    </div>


                </section>


            </main>


            <Footer />

        </div>
    );
}


export default UserHome;