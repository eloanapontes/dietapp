import sequelize from "./config/database";
import { Alimento } from "./models/Alimento";

async function seed() {
  try {
    await sequelize.authenticate();
    const alimentos = [
      { nome: "Arroz Branco", calorias: 130 },
      { nome: "Feijão Carioca", calorias: 76 },
      { nome: "Frango Grelhado", calorias: 165 },
      { nome: "Ovo Cozido", calorias: 155 },
      { nome: "Salada de Alface", calorias: 15 },
      { nome: "Maçã", calorias: 52 },
      { nome: "Banana", calorias: 89 },
    ];

    for (const a of alimentos) {
      await Alimento.findOrCreate({
        where: { nome: a.nome },
        defaults: a
      });
    }

    console.log("Dados iniciais inseridos com sucesso!");
    process.exit(0);
  } catch (error) {
    console.error("Erro ao popular o banco:", error);
    process.exit(1);
  }
}

seed();
