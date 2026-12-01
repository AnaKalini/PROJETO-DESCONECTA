const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');
require('dotenv').config();

const api = express();
const url = process.env.DATABASE_URL;
const client = new MongoClient(url);
const PORT = process.env.PORT || 3000;

let collection;

// Configurações do Express
api.set('view engine', 'ejs');
api.use(express.urlencoded({ extended: true }));
api.use(express.static('public'));

// Rota inicial (Formulário de Cadastro)
api.get('/', (req, res) => {
    res.render('index.ejs');
});

// Cadastrar novo registro
api.post('/show', async (req, res) => {
    try {
        const novoRegistro = {
            nomeCompleto: req.body.nomeCompleto,
            cpf: req.body.cpf,
            escola: req.body.escola,
            serieTurma: req.body.serieTurma,
            telefone: req.body.telefone,
            email: req.body.email
        };

        await collection.insertOne(novoRegistro);
        res.redirect('/show');
    } catch (erro) {
        console.error('Erro ao cadastrar registro:', erro);
        res.status(500).send('Erro ao salvar os dados.');
    }
});

// Listar todos os registros
api.get('/show', async (req, res) => {
    try {
        const crud = await collection.find().toArray();
        res.render('show.ejs', { crud });
    } catch (erro) {
        console.error('Erro ao buscar registros:', erro);
        res.status(500).send('Erro ao carregar a lista.');
    }
});

// Exibir formulário de edição
api.get('/edit/:id', async (req, res) => {
    try {
        const crud = await collection.find({ _id: new ObjectId(req.params.id) }).toArray();
        res.render('edit.ejs', { crud });
    } catch (erro) {
        console.error('Erro ao carregar edição:', erro);
        res.redirect('/show');
    }
});

// Salvar edição do registro
api.post('/edit/:id', async (req, res) => {
    try {
        await collection.updateOne(
            { _id: new ObjectId(req.params.id) },
            {
                $set: {
                    nomeCompleto: req.body.nomeCompleto,
                    cpf: req.body.cpf,
                    escola: req.body.escola,
                    serieTurma: req.body.serieTurma,
                    telefone: req.body.telefone,
                    email: req.body.email
                }
            }
        );
        res.redirect('/show');
    } catch (erro) {
        console.error('Erro ao atualizar registro:', erro);
        res.status(500).send('Erro ao atualizar os dados.');
    }
});

// Deletar registro
api.get('/delete/:id', async (req, res) => {
    try {
        await collection.deleteOne({ _id: new ObjectId(req.params.id) });
        res.redirect('/show');
    } catch (erro) {
        console.error('Erro ao deletar registro:', erro);
        res.status(500).send('Erro ao excluir o registro.');
    }
});

// Conexão com o banco e inicialização do servidor
async function iniciarServidor() {
    try {
        await client.connect();
        const db = client.db('desconectaPlus');
        collection = db.collection('CRUD');
        console.log('Banco de dados conectado com sucesso.');

        api.listen(PORT, () => {
            console.log(`Servidor rodando na porta ${PORT}`);
        });
    } catch (erro) {
        console.error('Erro ao iniciar a aplicação:', erro);
    }
}

iniciarServidor();


