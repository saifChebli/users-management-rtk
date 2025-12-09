import axios from "axios";


const BASE_URL = "https://jsonplaceholder.typicode.com/users"


export const fetchUsersApi = () => axios.get(BASE_URL)