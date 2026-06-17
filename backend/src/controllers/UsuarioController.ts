import { Request, Response } from "express";
import { Usuario } from "../models/Usuario";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const jwtSecret = process.env.JWT_SECRET || "seu_segredo_jwt";

export const UsuarioController = {
  async login(req: Request, res: Response) {
    try {
      const { email, senha } = req.body;

      if (!email || !senha) {
        return res
          .status(400)
          .json({ message: "Email e senha sao obrigatorios" });
      }

      const usuario = await Usuario.findOne({ where: { email } });

      if (!usuario) {
        return res.status(401).json({ message: "Credenciais invalidas" });
      }

      const senhaCorreta = await bcrypt.compare(senha, usuario.senha);

      if (!senhaCorreta) {
        return res.status(401).json({ message: "Credenciais invalidas" });
      }

      const token = jwt.sign({ id: usuario.id }, jwtSecret, {
        expiresIn: "1d",
      });

      return res.json({
        token,
        usuario: {
          id: usuario.id,
          nome: usuario.nome,
          email: usuario.email,
          cpf: usuario.cpf,
        },
      });
    } catch (error) {
      console.error("Erro no login:", error);
      return res.status(500).json({ message: "Erro interno do servidor" });
    }
  },

  async registro(req: Request, res: Response) {
    try {
      const { nome, email, senha, cpf } = req.body;

      if (!nome || !email || !senha || !cpf) {
        return res
          .status(400)
          .json({ message: "Nome, email, senha e CPF sao obrigatorios" });
      }

      const usuarioExistente = await Usuario.findOne({
        where: { email },
      });

      if (usuarioExistente) {
        return res.status(400).json({ message: "Email ja esta em uso" });
      }

      const novoUsuario = await Usuario.create({
        nome,
        email,
        cpf,
        senha,
      });

      const token = jwt.sign({ id: novoUsuario.id }, jwtSecret, {
        expiresIn: "1d",
      });

      return res.status(201).json({
        token,
        usuario: {
          id: novoUsuario.id,
          nome: novoUsuario.nome,
          email: novoUsuario.email,
          cpf: novoUsuario.cpf,
        },
      });
    } catch (error) {
      console.error("Erro no registro:", error);
      return res.status(500).json({ message: "Erro interno do servidor" });
    }
  },

  async getPerfil(req: Request, res: Response) {
    try {
      const userId = req.userId;

      const usuario = await Usuario.findByPk(userId, {
        attributes: { exclude: ["senha"] },
      });

      if (!usuario) {
        return res.status(404).json({ message: "Usuario nao encontrado" });
      }

      return res.json(usuario);
    } catch (error) {
      console.error("Erro ao buscar perfil:", error);
      return res.status(500).json({ message: "Erro interno do servidor" });
    }
  },

  async updatePerfil(req: Request, res: Response) {
    try {
      const userId = req.userId;
      const { nome, email } = req.body;

      const usuario = await Usuario.findByPk(userId);

      if (!usuario) {
        return res.status(404).json({ message: "Usuario nao encontrado" });
      }

      await usuario.update({ nome, email });

      return res.json({ message: "Perfil atualizado com sucesso" });
    } catch (error) {
      console.error("Erro ao atualizar perfil:", error);
      return res.status(500).json({ message: "Erro interno do servidor" });
    }
  },
};
