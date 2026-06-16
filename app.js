const express = require('express');
const paymentController = require('./controllers/paymentController');

const app = express();
const PORT = 3000;

// Permite que o Express leia o corpo da requisicao em JSON.
// Exemplo: quando o usuario envia { "userId": "1", "amount": 100, "currency": "BRL" },
// esses dados ficam disponiveis em req.body dentro do controller.
app.use(express.json());

// Rota que recebe os dados do pagamento enviados pelo usuario.
// Depois que a informacao chega aqui, ela e encaminhada para o controller.
app.post('/process-payment', paymentController.processPayment);

// Inicia o servidor e deixa a API pronta para receber requisicoes.
app.listen(PORT, function () {
  console.log('Servidor rodando na porta ' + PORT);
});

module.exports = app;
