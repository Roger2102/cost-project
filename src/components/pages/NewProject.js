import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ProjectForm from "../project/ProjectForm";
import Message from "../layout/Message";
import styles from "./NewProject.module.css";

function NewProject() {
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const navigate = useNavigate();

  function createProject(project) {
    project.cost = 0;
    project.services = [];

    fetch("http://localhost:5000/projects", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(project),
    })
      .then((resp) => resp.json())
      .then((data) => {
        setMessage("Projeto criado com sucesso!");
        setMessageType("success");

        // redireciona para a página de projetos depois de 2s
        setTimeout(() => navigate("/projects"), 2000);
      })
      .catch((err) => {
        console.log(err);
        setMessage("Erro ao criar projeto!");
        setMessageType("error");
      });
  }

  return (
    <div className={styles.newproject_container}>
      <h1>Novo Projeto</h1>
      <p>Crie seu projeto para depois adicionar os serviços</p>

      {/* Mensagem de feedback */}
      <Message type={messageType} msg={message} />

      {/* Formulário */}
      <ProjectForm handleSubmit={createProject} btnText="Criar Projeto" />
    </div>
  );
}

export default NewProject;
