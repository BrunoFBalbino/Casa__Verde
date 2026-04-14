import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import { sendSimpleMessage } from "./mailService.js";
console.log("ARQUIVO ATUAL SENDO EXECUTADO");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/send-email", async (req, res) => {
  const { email } = req.body;

  try {
    await sendSimpleMessage(email);
    res.status(200).json({ message: "Email enviado!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao enviar email" });
  }
});

app.listen(3001, () => {
  console.log("Servidor rodando na porta 3001");
});


