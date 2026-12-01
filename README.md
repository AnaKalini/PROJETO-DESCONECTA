# Desconecta+

> *Onde o foco vira conquista — FOCO . EQUILÍBRIO . CONQUISTA*

O **Desconecta+** é uma plataforma integrada (Web e Mobile) desenvolvida para incentivar o foco e o equilíbrio digital no ambiente escolar. O sistema transforma o tempo offline do estudante em sala de aula em pontuação, recompensas e conquistas acadêmicas.

---

## Status do Projeto

🚧 **Em desenvolvimento (MVP Web funcional)**  
Atualmente, o módulo web conta com o fluxo completo de gerenciamento de estudantes (CRUD) funcionando e integrado ao servidor.

---

## Funcionalidades

### Já implementadas (Versão Atual)
* **Cadastro de Estudantes:** Registro completo com Nome Completo, CPF, Escola, Série/Turma, Telefone e E-mail.
* **Listagem de Registros:** Visualização organizada de todos os alunos cadastrados no sistema.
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
* **Gerenciamento de Ambiente:** Variáveis de ambiente (`.env`)

---

## Estrutura do Projeto

```text
PROJETO-DESCONECTA/
├── public/          # Arquivos estáticos (CSS, imagens, logo e scripts do cliente)
├── views/           # Telas da aplicação em EJS (Cadastro, Listagem e Edição)
├── server.js        # Configuração do servidor e rotas da aplicação
├── package.json     # Dependências e scripts do projeto
└── .env             # Variáveis de ambiente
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
   Certifique-se de preencher as configurações necessárias (como porta e conexão com o banco de dados) no arquivo `.env`.

5. **Inicie o servidor:**
   ```bash
   node server.js
   ```

6. **Acesse no navegador:**
   Abra `http://localhost:3000` (ou a porta definida no seu `server.js`).

---

## Autoria

Desenvolvido por **Ana Kalini** — [GitHub](https://github.com)
