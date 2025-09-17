import React, { useState } from "react";
import CadastrarAluno from "./components/aluno/cadastrarAluno/CadastrarAluno.jsx";
import ListarAlunos from "./components/aluno/ListarAluno/ListarAlunos.jsx";

function App() {
  const [alunoEditando, setAlunoEditando] = useState(null);
  const [refresh, setRefresh] = useState(false); // 🔹 controla recarregamento

  // 🔹 função chamada quando cadastrar/editar for concluído
  const handleAtualizarLista = () => {
    setRefresh(!refresh); // inverte o estado para forçar reload
    setAlunoEditando(null); // limpa o form depois de salvar
  };

  return (
    <div>
      <h1>CRUD de Alunos</h1>
      <CadastrarAluno
        aluno={alunoEditando}
        setAlunoEditando={setAlunoEditando}
        onSubmit={handleAtualizarLista} // 🔹 dispara atualização
      />
      <ListarAlunos onEditar={setAlunoEditando} refresh={refresh} /> 
      {/* 🔹 passa refresh para o componente da lista */}
    </div>
  );
}

export default App;
