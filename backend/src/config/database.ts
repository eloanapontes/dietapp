import { Sequelize } from "sequelize-typescript";
import { Usuario } from "../models/Usuario";
import { Dieta } from "../models/Dieta";
import { Refeicao } from "../models/Refeicao";
import { Alimento } from "../models/Alimento";
import { RefeicaoAlimento } from "../models/RefeicaoAlimento";

const sequelize = new Sequelize({
  database: process.env.DB_NAME || "dietapp",
  username: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  dialect: "mysql",
  logging: console.log, // corrigindo o aviso de deprecação
  models: [Usuario, Dieta, Refeicao, Alimento, RefeicaoAlimento],
});

export default sequelize;
