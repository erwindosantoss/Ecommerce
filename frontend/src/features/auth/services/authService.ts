import axios from "axios";

const API_URL = "http://localhost:3001";

export const loginService = async (email: string, password: string) => {
  const response = await axios.post(`${API_URL}/login`, {
    email,
    password,
  });

  return response.data; 
};