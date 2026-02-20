import axios from "axios";

const api = axios.create({
  baseURL: "https://postman-echo.com",
  timeout: 10000,
});

export const login = async (email: string, password: string) => {
  const { data } = await api.post("/post", {
    email,
    password,
  });

  return data;
};
