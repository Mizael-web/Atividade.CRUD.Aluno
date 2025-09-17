import axios from "axios";

// Base URL do seu backend
const API_URL = "http://localhost:3000"; // ajuste se seu backend estiver em outra porta

// Listar todos os alunos
export const listarTodos = async () => {
  return await axios.get(`${API_URL}/aluno`);
};

// Listar aluno por matrícula
export const listarPorMatricula = async (matricula) => {
  return await axios.get(`${API_URL}/aluno/${matricula}`);
};

// Criar um novo aluno
export const criar = async (aluno) => {
  return await axios.post(`${API_URL}/aluno`, aluno);
};

// Editar aluno existente
export const editar = async (matricula, aluno) => {
  return await axios.put(`${API_URL}/aluno/${matricula}`, aluno);
};

// Excluir aluno por matrícula
export const excluirPorMatricula = async (matricula) => {
  return await axios.delete(`${API_URL}/aluno/${matricula}`);
};

// Excluir todos os alunos
export const excluirTodos = async () => {
  return await axios.delete(`${API_URL}/aluno`);
};
