import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    "http://localhost:8000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getTasks = async (params = {}) => {
  const response = await api.get("/tasks/", {
    params,
  });

  return response.data;
};

export const createTask = async (task) => {
  const response = await api.post("/tasks/", task);

  return response.data;
};

export const updateTask = async (id, task) => {
  const response = await api.put(`/tasks/${id}`, task);

  return response.data;
};

export const toggleTask = async (id) => {
  const response = await api.patch(
    `/tasks/${id}/toggle`
  );

  return response.data;
};

export const deleteTask = async (id) => {
  await api.delete(`/tasks/${id}`);
};

export default api;