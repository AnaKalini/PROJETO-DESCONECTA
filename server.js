const express = require('express')
const api = express()
const { MongoClient, ObjectId } = require ('mongodb')
const dotenv = require ('dotenv')
dotenv.config()
const url = process.env.DATABASE_URL
const client = new MongoClient(url)
let collection

api.set('view engine', 'ejs')
api.use(express.urlencoded({extended:true}))
api.use(express.static('public'))
//renderizar
api.get('/', (req, res) => {
    res.render('index.ejs')
})

// adicionar os dados no banco de dados (cadastrar)
api.post('/show', async (req, res)=>{
    await collection.insertOne({
        nomeCompleto: req.body.nomeCompleto,
        cpf: req.body.cpf,
        escola: req.body.escola,
        serieTurma: req.body.serieTurma,
        telefone: req.body.telefone,
        email: req.body.email
    })
    res.redirect('/show')
})

api.get ('/show', async (req, res)=>{
    const crud = await collection.find().toArray()
    //visualizar o show.ejs a o nome crud
    res.render('show.ejs', {crud})
})
// rota para editar
api.post('/edit/:id', async (req, res) =>{ //function do servidor
    await collection.updateOne(//banco de dados
        {_id:new ObjectId(req.params.id)},
        {
            $set:{
                nomeCompleto: req.body.nomeCompleto,
                cpf: req.body.cpf,
                escola: req.body.escola,
                serieTurma: req.body.serieTurma,
                telefone: req.body.telefone,
                email: req.body.email
            }
        }
    )
    res.redirect('/show')
})

//visualizar o editar
api.get('/edit/:id', async (req, res)=>{
    const crud = await collection.find(
        {_id: new ObjectId(req.params.id)}).toArray()
    res.render('edit.ejs',{crud})
    })
//delete
api.get('/delete/:id', async (req,res) =>{
    await collection.deleteOne({_id: new ObjectId(req.params.id)})
    res.redirect('/show')
})
//criar o servidor e iniciar o servidor e banco
async function iniciar(){
    await client.connect()
    const db = client.db("DESCONECTA")
    collection = db.collection("CRUD")
    console.log("banco conectado com sucesso")

    api.listen(3000, function(){
        console.log("meu servidor esta rodando na porta 3000")
    })
}

iniciar ().catch(function (erro){
    console.error("Erro ao iniciar a aplicação" + erro)
})


