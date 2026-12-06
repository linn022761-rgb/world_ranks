import axios from "axios";

const apikey = import.meta.env.VITE_API_KEY;
export const api = axios.create({
    baseURL:import.meta.env.VITE_API_URL,
    headers:{
        'Content-Type':'application/json',
        'Authorization':`Bearer ${apikey}`
    }
})