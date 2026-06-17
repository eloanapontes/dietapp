import { Request, Response } from "express";
import { Refeicao } from "../models/Refeicao";
import { Alimento } from "../models/Alimento";

export const RefeicaoController = {
  async create(req: Request, res: Response) {
    try {
      const { nome, horario = "00:00", alimentos = [] } = req.body;
      const userId = req.userId;

      if (!nome || !Array.isArray(alimentos)) {
        return res
          .status(400)
          .json({ error: "Nome e lista de alimentos sao obrigatorios." });
      }

      const refeicao = await Refeicao.create({
        nome,
        horario,
        usuarioId: userId,
      });

      if (alimentos.length > 0) {
        await refeicao.$set("alimentos", alimentos);
      }

      return res
        .status(201)
        .json({ message: "Refeicao criada com sucesso!", refeicao });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao criar refeicao." });
    }
  },

  async getAll(req: Request, res: Response) {
    try {
      const { page = 1, limit = 10 } = req.query;
      const offset = (Number(page) - 1) * Number(limit);

      const { rows: refeicoes, count: total } = await Refeicao.findAndCountAll({
        where: { usuarioId: req.userId },
        limit: Number(limit),
        offset,
        include: [Alimento],
      });

      const refeicoesComCalorias = refeicoes.map((refeicao: any) => {
        const totalCalorias = (refeicao.alimentos || []).reduce(
          (acc: number, alimento: Alimento) => acc + Number(alimento.calorias),
          0
        );

        return {
          ...refeicao.toJSON(),
          totalCalorias,
        };
      });

      return res.json({
        total,
        paginaAtual: Number(page),
        totalPaginas: Math.ceil(total / Number(limit)),
        dados: refeicoesComCalorias,
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao listar refeicoes." });
    }
  },

  async updateAlimentos(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { alimentos } = req.body;

      if (!Array.isArray(alimentos)) {
        return res
          .status(400)
          .json({ error: "Lista de alimentos deve ser um array." });
      }

      const refeicao = await Refeicao.findOne({
        where: { id, usuarioId: req.userId },
      });

      if (!refeicao) {
        return res.status(404).json({ error: "Refeicao nao encontrada." });
      }

      await refeicao.$set("alimentos", alimentos);

      return res.json({
        message: "Alimentos da refeicao atualizados com sucesso!",
      });
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao atualizar alimentos da refeicao." });
    }
  },

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { nome, horario } = req.body;

      if (!nome || typeof nome !== "string") {
        return res
          .status(400)
          .json({ error: "Nome da refeicao e obrigatorio." });
      }

      const refeicao = await Refeicao.findOne({
        where: { id, usuarioId: req.userId },
      });

      if (!refeicao) {
        return res.status(404).json({ error: "Refeicao nao encontrada." });
      }

      await refeicao.update({ nome, horario: horario || refeicao.horario });

      return res.json({ message: "Refeicao atualizada com sucesso!", refeicao });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao atualizar refeicao." });
    }
  },

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const refeicao = await Refeicao.findOne({
        where: { id, usuarioId: req.userId },
      });

      if (!refeicao) {
        return res.status(404).json({ error: "Refeicao nao encontrada." });
      }

      await refeicao.destroy();
      return res.status(204).send();
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao deletar refeicao." });
    }
  },
};
