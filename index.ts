import bcrypt from "bcrypt";
import { connection } from "./db.js";

async function addUser(
  nome: string,
  email: string,
  idade: number,
  senha: string
) {
  const senhaHash = await bcrypt.hash(senha, 10);

  await connection.execute(
    "INSERT INTO `tabela de users` (email, nome, senha, idade) VALUES (?, ?, ?, ?)",
    [email, nome, senhaHash, idade]
  );

  console.log("🔥 Usuário inserido com sucesso!");
}

await addUser("teste2", "aaa2@gmail.com", 17, "1234gu");
