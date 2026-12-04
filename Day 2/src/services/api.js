import axios from "axios";

const api = axios.create({
    baseURL : "https://jsonplaceholder.typicode.com/users/1",
    timeout : 10000

});

export default api; 