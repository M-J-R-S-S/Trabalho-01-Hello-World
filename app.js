const { json } = require('body-parser');
const express = require('express');
const app = express();


let avisos = [
    {bilhete:'Compre pão'},
    {aviso:'conta de luz venceu'},
    {alguma_coisa:'nada'}
]
app.get('/', (req,res) => { 
    res.send('Inicio')
});

app.get('/avisos', (req, res) => {
  console.log(avisos)
})

app.post('/avisos', (req, res) => {
    const {titulo, mensagem} = req.body

    if (!titulo) {
    return res.status(400).json({ 
      erro: "O campo 'titulo' é obrigatório." 
    });
  }

  if (!mensagem) {
    return res.status(400).json({ 
      erro: "O campo 'mensagem' é obrigatório." 
    });
  }

const avisonovo =
{titulo: titulo,
mensagem: mensagem}

  avisos.push(avisonovo);

  return res.status(201).json({
    mensagem:'Aviso criado',
    dados: avisonovo
  })

})

app.listen(3000, () => {
    console.log('Porta 3000')
})