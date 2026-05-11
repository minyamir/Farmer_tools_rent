import apiClient from "./client";

export const fetchMachines = async (category = "") => {
  const response = await apiClient.get(`/machines?category=${category}`);
  return response.data;
};

export const fetchMachineById = async (id) => {
  const response = await apiClient.get(`/machines/${id}`);
  return response.data;
};

export const createMachine = async (machineData) => {
  const response = await apiClient.post("/machines", machineData);
  return response.data;
};

export const deleteMachine = async (id) => {
  const response = await apiClient.delete(`/machines/${id}`);
  return response.data;
};