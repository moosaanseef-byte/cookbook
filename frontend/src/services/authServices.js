import api from "./api";

export const registerUser = async(userData) =>{
    const response = await api.post("/auth/register",userData);
    return response.data;
};

export const loginUser = async(Credentials)=>{
    const response = await api.post("/auth/login", Credentials);
    return response.data;
};

export const getCurrentUser = async() =>{
    const response = await api.get("/auth/me");
    return response.data;
};