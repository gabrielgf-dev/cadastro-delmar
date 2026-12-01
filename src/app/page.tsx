"use client";

import { useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [idade, setIdade] = useState("");
  const [status, setStatus] = useState("");

  async function enviarCadastro(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!nome || !telefone || !idade) {
      setStatus("Preencha todos os campos.");
      return;
    }

    setStatus("Simulação concluída. Nenhum dado foi enviado ou armazenado.");

    setNome("");
    setTelefone("");
    setIdade("");
  }

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.content}>
          <p className={styles.tag}>Cadastro de Voluntários DelMar</p>

          <h1>Participe da ação e ajude a comunidade de Olinda</h1>

          <p className={styles.description}>
            Protótipo de cadastro de voluntários. Use apenas dados fictícios: nenhuma inscrição real será realizada.
          </p>
        </div>

        <form className={styles.form} onSubmit={enviarCadastro}>
          <h2>Quero ser voluntário</h2>

          <label>
            Nome completo
            <input
              type="text"
              placeholder="Digite seu nome"
              value={nome}
              onChange={(event) => setNome(event.target.value)}
            />
          </label>

          <label>
            Telefone
            <input
              type="tel"
              placeholder="(81) 99999-9999"
              value={telefone}
              onChange={(event) => setTelefone(event.target.value)}
            />
          </label>

          <label>
            Idade
            <input
              type="number"
              placeholder="Ex: 25"
              value={idade}
              onChange={(event) => setIdade(event.target.value)}
            />
          </label>

          <button type="submit">Simular cadastro</button>

          {status && <p className={styles.status}>{status}</p>}
        </form>
      </section>
    </main>
  );
}