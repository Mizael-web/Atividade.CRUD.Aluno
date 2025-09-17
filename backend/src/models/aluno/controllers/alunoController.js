const AlunoModel = require("../models/alunoModels");
// const debug = require("debug")("app:aluno"); // use se quiser logs

class AlunoController {
  static async criar(requisicao, resposta) {
    try {
      const { matricula, nome, email, senha } = requisicao.body;
      if (!matricula || !nome || !email || !senha) {
        return resposta
          .status(400)
          .json({ mensagem: "Todos os campos devem ser fornecidos!" });
      }
      const novoAluno = await AlunoModel.criar(matricula, nome, email, senha);
      resposta
        .status(201)
        .json({ mensagem: "Aluno criado com sucesso", aluno: novoAluno });
    } catch (error) {
      resposta
        .status(500)
        .json({ mensagem: "Erro ao criar o aluno!", erro: error.message });
    }
  }

  static async editar(requisicao, resposta) {
    try {
      const { matricula } = requisicao.params;
      const { nome, email, senha } = requisicao.body;

      if (!nome || !email || !senha) {
        return resposta
          .status(400)
          .json({ mensagem: "Todos os campos devem ser preenchidos!" });
      }

      const aluno = await AlunoModel.editar(matricula, nome, email, senha);

      if (!aluno) {
        return resposta.status(404).json({ mensagem: "Aluno não encontrado!" });
      }

      resposta.status(200).json({ mensagem: "Aluno editado com sucesso!", aluno });
    } catch (error) {
      resposta
        .status(500)
        .json({ mensagem: "Erro ao editar o aluno!", erro: error.message });
    }
  }

  static async listarTodos(requisicao, resposta) {
    try {
      const alunos = await AlunoModel.listar();
      if (!alunos || alunos.length === 0) {
        return resposta
          .status(204)
          .json({ mensagem: "Nenhum aluno encontrado!" });
      }
      resposta.status(200).json(alunos);
    } catch (error) {
      resposta
        .status(500)
        .json({ mensagem: "Erro ao listar os alunos!", erro: error.message });
    }
  }

  static async listarPorMatricula(requisicao, resposta) {
    try {
      const { matricula } = requisicao.params;
      const aluno = await AlunoModel.listarPorMatricula(matricula);

      if (!aluno) {
        return resposta.status(404).json({ mensagem: "Aluno não encontrado!" });
      }

      resposta.status(200).json(aluno);
    } catch (error) {
      resposta.status(500).json({
        mensagem: "Erro ao listar aluno por matrícula!",
        erro: error.message,
      });
    }
  }

  static async excluirTodos(requisicao, resposta) {
    try {
      // debug("Rota raiz foi acessada!");
      await AlunoModel.excluirTodos();
      resposta
        .status(200)
        .json({ mensagem: "Todos os alunos foram excluídos com sucesso!" });
    } catch (error) {
      resposta.status(500).json({
        mensagem: "Erro ao excluir todos os alunos!",
        erro: error.message,
      });
    }
  }

  static async excluirPorMatricula(requisicao, resposta) {
    try {
      const { matricula } = requisicao.params;
      const aluno = await AlunoModel.listarPorMatricula(matricula);

      if (!aluno) {
        return resposta.status(404).json({ mensagem: "Aluno não encontrado!" });
      }

      await AlunoModel.excluirPorMatricula(matricula);
      resposta.status(200).json({ mensagem: "Aluno excluído com sucesso!" });
    } catch (error) {
      resposta
        .status(500)
        .json({ mensagem: "Erro ao excluir o aluno!", erro: error.message });
    }
  }
}

module.exports = AlunoController;
