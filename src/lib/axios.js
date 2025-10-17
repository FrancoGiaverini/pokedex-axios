import axios from "axios";


const api = axios.create({
  baseURL: "https://pokeapi.co/api/v2/", 
  timeout: 5000
});


api.interceptors.request.use(
  (config) => {
    console.log("➡️ Petición enviada:", config.url);
    return config;
  },
  (error) => Promise.reject(error)
);


api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("❌ Error en la respuesta:", error.message);
    return Promise.reject(error);
  }
);

export default api;
