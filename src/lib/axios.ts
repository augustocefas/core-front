// src/lib/axios.ts
import axios from "axios";

// URL base da API (ajuste conforme necessário)
const BASE_URL = import.meta.env.VITE_BACKEND_URL;

// Criar instância do Axios
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000, // 10 segundos
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor de requisição
api.interceptors.request.use(
  (config) => {
    // Adicionar token de autenticação se existir
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log("Token adicionado ao header Authorization");
      console.log(`Token: ${token}`); // Log do token para depuração
    }

    // Log apenas em desenvolvimento
    if (import.meta.env.DEV) {
      console.log(
        `📤 Request: ${config.method?.toUpperCase()} ${config.url}`,
        config.data || ""
      );
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor de resposta
api.interceptors.response.use(
  (response) => {
    // Log apenas em desenvolvimento
    if (import.meta.env.DEV) {
      console.log(
        `📥 Response: ${response.status} ${response.config.url}`,
        response.data
      );
    }

    return response;
  },
  (error) => {
    // Tratamento global de erros
    if (import.meta.env.DEV) {
      console.error("❌ Axios Error:", {
        url: error.config?.url,
        method: error.config?.method,
        status: error.response?.status,
        data: error.response?.data,
        message: error.message,
      });
    }

    // Tratamento específico por status
    if (error.response?.status === 401) {
      // Token expirado ou inválido
      localStorage.removeItem("token");
      window.location.href = "/login";
    }

    if (error.response?.status === 403) {
      // Acesso negado
      console.error("Acesso negado");
    }

    // Padronizar o formato do erro
    const apiError = {
      status: error.response?.status || 500,
      message:
        error.response?.data?.message || error.message || "Erro desconhecido",
      data: error.response?.data,
    };

    return Promise.reject(apiError);
  }
);

export default api;
