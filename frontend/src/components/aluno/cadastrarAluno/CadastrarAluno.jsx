import React, { useState, useEffect } from "react";
import { criar, editar } from "../../../service/alunoService"; // 🔹 corrigido 'service' -> 'services'

function CadastrarAluno({ aluno, setAlunoEditando, onSubmit }) { // 🔹 recebe onSubmit do App.jsx
  const [nome, setNome] = useState("");
  const [matricula, setMatricula] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erroMsg, setErroMsg] = useState("");
  const [sucessoMsg, setSucessoMsg] = useState("");

  useEffect(() => {
    if (aluno) {
      setNome(aluno.nome);
      setMatricula(aluno.matricula);
      setEmail(aluno.email);
      setSenha(aluno.senha);
    } else {
      setNome(""); 
      setMatricula(""); 
      setEmail(""); 
      setSenha("");
    }
  }, [aluno]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (aluno) {
        await editar(aluno.matricula, { nome, email, senha });
        setSucessoMsg("Aluno editado com sucesso!");
      } else {
        await criar({ matricula, nome, email, senha });
        setSucessoMsg("Aluno cadastrado com sucesso!");
      }
      setErroMsg("");
      
      // 🔹 dispara atualização da lista no App.jsx
      if (onSubmit) onSubmit();

      // limpa form
      setAlunoEditando(null);
      setNome(""); setMatricula(""); setEmail(""); setSenha("");
    } catch (error) {
      setErroMsg(error.response?.data?.mensagem || "Erro desconhecido");
      setSucessoMsg("");
    }
  };

  return (
    <div className="card">
      <h2>{aluno ? "Editar Aluno" : "Cadastrar Aluno"}</h2>
      {erroMsg && <p className="error">{erroMsg}</p>}
      {sucessoMsg && <p className="success">{sucessoMsg}</p>}
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Nome" 
          value={nome} 
          onChange={e => setNome(e.target.value)} 
        />
        <input 
          type="text" 
          placeholder="Matrícula" 
          value={matricula} 
          onChange={e => setMatricula(e.target.value)} 
          disabled={!!aluno} 
        />
        <input 
          type="email" 
          placeholder="Email" 
          value={email} 
          onChange={e => setEmail(e.target.value)} 
        />
        <input 
          type="password" 
          placeholder="Senha" 
          value={senha} 
          onChange={e => setSenha(e.target.value)} 
        />
        <button type="submit">{aluno ? "Editar" : "Cadastrar"}</button>
        {aluno && <button type="button" onClick={() => setAlunoEditando(null)}>Cancelar</button>}
      </form>
    </div>
  );
}

export default CadastrarAluno;
