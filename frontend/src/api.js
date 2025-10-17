// import axios from "axios";

// const API_URL = "http://127.0.0.1:8000/api/tasks/";

// export const getTasks = () => axios.get(API_URL);
// export const createTask = (task) => axios.post(API_URL, task);
// export const updateTask = (id, task) => axios.put(`${API_URL}${id}/`, task);
// export const patchTask = (id, task) => axios.patch(`${API_URL}${id}/`, task);
// export const deleteTask = (id) => axios.delete(`${API_URL}${id}/`);


import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api/";

const axiosInstance = axios.create({
  baseURL: API_URL,
});

// Add token dynamically
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  console.log("Attaching token:", token); // ✅ debug token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getTasks = () => axiosInstance.get("tasks/");
export const createTask = (data) => axiosInstance.post("tasks/", data);
export const patchTask = (id, data) => axiosInstance.patch(`tasks/${id}/`, data);
export const deleteTask = (id) => axiosInstance.delete(`tasks/${id}/`);
export const loginUser = (data) => axiosInstance.post("login/", data);
export const registerUser = (data) => axiosInstance.post("register/", data);

export const getUsers = () => axiosInstance.get("users/");
export const deleteUser = (id) => axiosInstance.delete(`users/${id}/`);
