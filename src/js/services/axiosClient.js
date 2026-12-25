import axios from 'axios';

const axiosClient = axios.create({
    baseURL: 'http://localhost:9090/api', // Base URL for all requests
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true, // Include credentials (cookies) in requests
});

export default axiosClient;