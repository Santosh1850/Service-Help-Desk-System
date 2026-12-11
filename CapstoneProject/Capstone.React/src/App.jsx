import React, { useState } from "react";
import {
    BrowserRouter,
    Navigate,
    Route,
    Routes
} from "react-router-dom";

import Login from "./components/Login";
import UserHome from "./components/UserHome";
import RaiseRequest from "./components/RaiseRequest";
import ReopenRequest from "./components/ReopenRequest";
import AdminHome from "./components/AdminHome";
import SearchRequests from "./components/SearchRequests";
import DeleteRequest from "./components/DeleteRequest";

import "./App.css";

function ProtectedRoute({
    user,
    allowedRole,
    children
}) {
    if (!user) {
        return <Navigate to="/" replace />;
    }

    const roleName =
        user.role?.roleName ||
        user.role?.RoleName;

    if (
        roleName?.toLowerCase() !==
        allowedRole.toLowerCase()
    ) {
        return <Navigate to="/" replace />;
    }

    return children;
}

function App() {
    const [user, setUser] = useState(null);

    const handleLogout = () => {
        setUser(null);
    };

    return (
        <BrowserRouter>

            <Routes>

                {/* LOGIN */}
                <Route
                    path="/"
                    element={
                        user ? (
                            <Navigate
                                to={
                                    (
                                        user.role?.roleName ||
                                        user.role?.RoleName
                                    )?.toLowerCase() ===
                                        "admin"
                                        ? "/admin"
                                        : "/user"
                                }
                                replace
                            />
                        ) : (
                            <Login
                                setUser={setUser}
                            />
                        )
                    }
                />

                {/* USER HOME */}
                <Route
                    path="/user"
                    element={
                        <ProtectedRoute
                            user={user}
                            allowedRole="User"
                        >
                            <UserHome
                                user={user}
                                onLogout={handleLogout}
                            />
                        </ProtectedRoute>
                    }
                />

                {/* RAISE REQUEST */}
                <Route
                    path="/raise-request"
                    element={
                        <ProtectedRoute
                            user={user}
                            allowedRole="User"
                        >
                            <RaiseRequest
                                user={user}
                            />
                        </ProtectedRoute>
                    }
                />

                {/* REOPEN REQUEST */}
                <Route
                    path="/reopen-request/:requestId"
                    element={
                        <ProtectedRoute
                            user={user}
                            allowedRole="User"
                        >
                            <ReopenRequest />
                        </ProtectedRoute>
                    }
                />

                {/* ADMIN HOME */}
                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute
                            user={user}
                            allowedRole="Admin"
                        >
                            <AdminHome
                                user={user}
                                onLogout={handleLogout}
                            />
                        </ProtectedRoute>
                    }
                />

                {/* SEARCH REQUESTS */}
                <Route
                    path="/search-requests"
                    element={
                        <ProtectedRoute
                            user={user}
                            allowedRole="Admin"
                        >
                            <SearchRequests />
                        </ProtectedRoute>
                    }
                />

                {/* INVALID URL */}
                <Route
                    path="*"
                    element={
                        <Navigate
                            to="/"
                            replace
                        />
                    }
                />

                { /*Delete Request*/}

                <Route
                    path="/delete-request/:requestId"
                    element={
                        <ProtectedRoute
                            user={user}
                            allowedRole="User"
                        >
                            <DeleteRequest />
                        </ProtectedRoute>
                    }
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;


