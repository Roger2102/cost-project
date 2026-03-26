import React from "react";
import styles from "./Contact.module.css";
import contact from "../../img/contact.svg"; // imagem ilustrativa

function Contato() {
  return (
    <section className={styles.contato_container}>
      <h1>Contato</h1>
      <p>Entre em contato conosco pelos canais abaixo:</p>

      <div className={styles.info_item}>
        <h2>📍 Endereço</h2>
        <p>Rua das Soluções, nº 123<br />Valparaíso de Goiás - GO<br />CEP: 72876-000</p>
      </div>

      <div className={styles.info_item}>
        <h2>📞 Telefone</h2>
        <p>(61) 99999-1234</p>
      </div>

      <div className={styles.info_item}>
        <h2>✉️ E-mail</h2>
        <p>contato@costs.com.br</p>
      </div>

      <img src={contact} alt="Contato" className={styles.contato_image} />
    </section>
  );
}

export default Contato;
