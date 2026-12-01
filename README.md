# Desconecta+

> *Onde o foco vira conquista — FOCO . EQUILÍBRIO . CONQUISTA*

O **Desconecta+** é uma plataforma integrada (Web e Mobile) desenvolvida para incentivar o foco e o equilíbrio digital no ambiente escolar. O sistema transforma o tempo offline do estudante em sala de aula em pontuação, recompensas e conquistas acadêmicas.

---

## Status do Projeto

🚧 **Em desenvolvimento (MVP Web funcional)**  
Atualmente, o módulo web conta com o fluxo completo de gerenciamento de estudantes (CRUD) funcionando e integrado ao servidor.

---

## Telas do Sistema

### Tela de Cadastro
<img width="1403" height="752" alt="TELA DE CADASTRO" src="https://github.com/user-attachments/assets/138da562-65ce-4c2c-a28a-81b5553659b4" />

### Listagem de Registros
<img width="1403" height="752" alt="TELA DE REGISTRO" src="https://github.com/user-attachments/assets/8ee1c430-567b-4a76-9596-38e063e84db5" />

### Edição de Registro
<img width="1403" height="752" alt="TELA DE EDITAR" src="https://github.com/user-attachments/assets/106ccee5-c5ca-41e2-9c94-a43d42e7d8c3" />

---

## Funcionalidades

### Já implementadas (Versão Atual)
* **Cadastro de Estudantes:** Registro completo com Nome Completo, CPF, Escola, Série/Turma, Telefone e E-mail.
* **Listagem de Registros:** Visualização organizada de todos os alunos cadastrados no banco de dados.
* **Edição de Dados:** Atualização rápida das informações de qualquer estudante registrado.
* **Exclusão de Registros:** Remoção de cadastros diretamente pela tabela de gerenciamento.

### Próximos Passos (Roadmap)
* [ ] Aplicativo Mobile para monitoramento de tempo offline em sala de aula.
* [ ] Sistema de pontuação e gamificação baseado no tempo sem uso do celular.
* [ ] Catálogo de recompensas e conquistas acadêmicas.
* [ ] Painel de acompanhamento para professores e gestores escolares.

---

## Tecnologias Utilizadas

* **Back-end:** Node.js (`server.js`)
* **Front-end / Templates:** EJS, HTML5, CSS3 e JavaScript
* **Banco de Dados:** MongoDB
* **Gerenciamento de Ambiente:** Variáveis de ambiente (`.env`)

---

## Estrutura do Projeto

```text
PROJETO-DESCONECTA/
├── public/          # Arquivos estáticos (CSS, imagens, logo e scripts do cliente)
├── views/           # Telas da aplicação em EJS (Cadastro, Listagem e Edição)
├── server.js        # Configuração do servidor, rotas e conexão com o MongoDB
├── package.json     # Dependências e scripts do projeto
└── .env             # Variáveis de ambiente (URI do MongoDB e porta)
```

---

## Como Executar Localmente

1. **Clone este repositório:**
   ```bash
   git clone https://github.com
   ```

2. **Acesse a pasta do projeto:**
   ```bash
   cd PROJETO-DESCONECTA
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Configure as variáveis de ambiente:**
   No arquivo `.env`, configure a string de conexão do seu banco **MongoDB** e a porta do servidor.

5. **Inicie o servidor:**
   ```bash
   node server.js
   ```

6. **Acesse no navegador:**
   Abra `http://localhost:3000` (ou a porta definida no seu `server.js`).

---

## Equipe de Desenvolvimento

* **Ana Kalini** — [GitHub](https://github.com)
* **Carla Karine**
* **Hugo Micael**
* **Wilson Silva**<img width="1403" height="752" alt="TELA DE CADASTRO" src="https://github.com/user-attachments/assets/8b2463c7-ac61-4312-8352-844766049c28" />
<img width="1403" height="752" alt="TELA DE CADASTRO" src="https://github.com/user-attachments/assets/8a7f4b01-ae44-4708-b63d-f6b9e986ce48" />

