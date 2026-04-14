import "dotenv/config";
import e from "express";
import FormData from "form-data";
import Mailgun from "mailgun.js";

export async function sendSimpleMessage(mail) {
  const mailgun = new Mailgun(FormData);

  const mg = mailgun.client({
    username: "api",
    key: process.env.API_KEY,
  });

  try {
    const data = await mg.messages.create(process.env.MAILGUN_DOMAIN, {
      from: `Casa-Verde <postmaster@${process.env.MAILGUN_DOMAIN}>`,
      to: [mail],
      subject: "Newsletter Casa Verde",
      text: `Olá! \n Boas-vindas à Casa Verde! Você se cadastrou em nossa newsletter e vai começar a receber e-mails com as novidades de nossa loja e dicas de como cuidar de suas plantas.\nAté logo!`,
    });

    console.log(data);
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}
