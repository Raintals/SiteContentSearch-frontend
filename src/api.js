import axios from "axios";

const API = axios.create({
    baseURL: "http://127.0.0.1:8000/api",
});

export const searchWebsite = (url, query) =>
    API.post("/search/", { url, query })