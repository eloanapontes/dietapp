import { Request, Response } from "express";
import { Dieta } from "../models/Dieta";
import { Refeicao } from "../models/Refeicao";
import { RefeicaoAlimento } from "../models/RefeicaoAlimento";
import { Alimento } from "../models/Alimento";
import sequelize from "../config/database";

function formatDietaResponse(dieta: Dieta | null) {
  if (!dieta) {
    return null;
  }

  const plain = dieta.toJSON() as any;

  return {
    ...plain,
    refeicoes: (plain.refeicoes || []).map((refeicao: any) => {
      const { refeicaoAlimentos = [], ...refeicaoData } = refeicao;

      return {
        ...refeicaoData,
        alimentos: refeicaoAlimentos.map((item: any) => ({
          id: item.alimento?.id,
          nome: item.alimento?.nome,
          calorias: Number(item.alimento?.calorias || 0),
          quantidade: Number(item.quantidade || 0),
        })),
      };
    }),
  };
}

const dietaInclude = [
  {
    model: Refeicao,
    include: [
      {
        model: RefeicaoAlimento,
        include: [Alimento],
      },
    ],
  },
];

export const DietaController = {
  create: async (req: Request, res: Response) => {
    const transaction = await sequelize.transaction();

    try {
      const { nome, dataCriacao, refeicoes } = req.body;
      const userId = req.userId;

      if (!nome || !Array.isArray(refeicoes) || refeicoes.length === 0) {
        await transaction.rollback();
        return res
          .status(400)
          .json({ message: "Nome e refeicoes sao obrigatorios." });
      }

      const dieta = await Dieta.create(
        {
          nome,
          dataCriacao: dataCriacao || new Date(),
          usuarioId: userId,
        },
        { transaction }
      );

      await Promise.all(
        refeicoes.map(async (refeicaoData: any) => {
          if (!refeicaoData.nome || !refeicaoData.horario) {
            throw new Error(
              "Nome e horario sao obrigatorios para cada refeicao."
            );
          }

          const refeicao = await Refeicao.create(
            {
              nome: refeicaoData.nome,
              horario: refeicaoData.horario,
              dietaId: dieta.id,
              usuarioId: userId,
            },
            { transaction }
          );

          if (refeicaoData.alimentos?.length > 0) {
            for (const alimentoData of refeicaoData.alimentos) {
              await RefeicaoAlimento.create(
                {
                  refeicaoId: refeicao.id,
                  alimentoId: alimentoData.id,
                  quantidade: alimentoData.quantidade,
                },
                { transaction }
              );
            }
          }
        })
      );

      await transaction.commit();

      const dietaCompleta = await Dieta.findByPk(dieta.id, {
        include: dietaInclude,
      });

      return res.status(201).json(formatDietaResponse(dietaCompleta));
    } catch (error) {
      await transaction.rollback();
      console.error("Erro ao criar dieta:", error);
      return res.status(500).json({
        message:
          error instanceof Error ? error.message : "Erro interno do servidor.",
      });
    }
  },

  getAll: async (req: Request, res: Response) => {
    try {
      const dietas = await Dieta.findAll({
        where: { usuarioId: req.userId },
        include: dietaInclude,
        order: [["createdAt", "DESC"]],
      });

      return res.json(dietas.map(formatDietaResponse));
    } catch (error) {
      console.error("Erro ao buscar dietas:", error);
      return res.status(500).json({ message: "Erro ao buscar dietas" });
    }
  },
};
