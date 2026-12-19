import axios from "axios";

const api = axios.create({
    baseURL: 'https://kiosk-backend-1-ur6w.onrender.com/api',
    timeout: 10000
})


// before every request, add the token if the user is logged in
api.interceptors.request.use((config)=>{

    const token = localStorage.getItem('token');

    if(token){
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
})


export default api;