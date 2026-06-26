import sequelize from "./config/database";
import { setupAssociations } from "./models/associations";

async function syncDatabase() {
  try {
    setupAssociations();
    console.log("Conectando ao banco de dados...");
    await sequelize.authenticate();
    console.log("Conexão estabelecida com sucesso.");
    
    console.log("Sincronizando modelos...");
    await sequelize.sync({ alter: true });
    console.log("Banco de dados sincronizado com sucesso!");
    process.exit(0);
  } catch (error) {
    console.error("Erro ao sincronizar o banco de dados:", error);
    process.exit(1);
  }
}

syncDatabase();
