import axios from "axios";

export const apiConfigAuth = axios.create({
  baseURL: "",
  timeout: 10000,
});