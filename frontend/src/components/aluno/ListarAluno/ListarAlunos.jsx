import React, { useState, useEffect } from "react";
import { listarTodos, excluirPorMatricula } from "../../../service/alunoService"; // 🔹 corrigido 'service' -> 'services'

function ListarAlunos({ onEditar, refresh }) { // 🔹 recebe refresh do App.jsx
  const [alunos, setAlunos] = useState([]);
  const [erroMsg, setErroMsg] = useState("");

  const carregarAlunos = async () => {
    try {
      const res = await listarTodos();
      setAlunos(res.data);
    } catch (error) {
      setErroMsg(error.response?.data?.mensagem || "Erro desconhecido");
    }
  };

  useEffect(() => {
    carregarAlunos();
  }, [refresh]); // 🔹 recarrega sempre que refresh mudar

  const handleExcluir = async (matricula) => {
    if (!window.confirm("Tem certeza que deseja excluir este aluno?")) return;
    try {
      await excluirPorMatricula(matricula);
      carregarAlunos(); // 🔹 mantém recarregamento após exclusão
    } catch (error) {
      setErroMsg(error.response?.data?.mensagem || "Erro ao excluir");
    }
  };

  return (
    <div className="card">
      <h2>Lista de Alunos</h2>
      {erroMsg && <p className="error">{erroMsg}</p>}
      <ul className="lista">
        {alunos.map((aluno) => (
          <li key={aluno.matricula} className="item">
            {aluno.nome} - {aluno.email} - Matrícula: {aluno.matricula}
            <div>
              <button onClick={() => onEditar(aluno)}>Editar</button>
              <button onClick={() => handleExcluir(aluno.matricula)}>Excluir</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListarAlunos;
