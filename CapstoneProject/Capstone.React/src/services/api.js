import axios from "axios";

const API_BASE_URL = "https://localhost:5193/api/ITSRPAPI";

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json"
    }
});

export const authenticateUser = async (userName, password) => {
    const response = await apiClient.get("/Authenticate", {
        params: {
            userName,
            password
        }
    });

    return response.data;
};

export const getAllRequests = async () => {
    const response = await apiClient.get("/GetAllRequest");

    return response.data;
};

export const getRequestsByUserName = async (userName) => {
    const response = await apiClient.get(
        "/GetRequestsByUserName",
        {
            params: {
                userName
            }
        }
    );

    return response.data;
};

export const getRequestById = async (requestId) => {
    const response = await apiClient.get(
        "/GetRequestById",
        {
            params: {
                reqId: requestId
            }
        }
    );

    return response.data;
};

export const createRequest = async (request) => {
    const response = await apiClient.post(
        "/CreateNewSerRequest",
        request
    );

    return response.data;
};

export const closeRequest = async (requestId) => {
    await apiClient.get("/CloseRequest", {
        params: {
            id: requestId
        }
    });
};

export const deleteRequest = async (requestId) => {
    await apiClient.get("/Delete", {
        params: {
            id: requestId
        }
    });
};

export const reopenRequest = async (request) => {
    const response = await apiClient.post(
        "/reopen",
        request
    );

    return response.data;
};