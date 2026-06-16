const paymentService = require('../services/paymentService');

function processPayment(req, res) {
  try {
    // Aqui chegam os dados que o usuario enviou no corpo da requisicao.
    // O controller pega apenas os campos necessarios para processar o pagamento.
    const userId = req.body.userId;
    const amount = req.body.amount;
    const currency = req.body.currency;

    // Monta um objeto simples para enviar ao service.
    const paymentData = {
      userId: userId,
      amount: amount,
      currency: currency
    };

    // Os dados sao enviados para o service, onde ficam as regras de negocio.
    const result = paymentService.processPayment(paymentData);

    // Se tudo der certo, o controller devolve o resultado para o usuario.
    return res.status(200).json(result);
  } catch (error) {
    // Se o service encontrar algum problema, o erro volta para ca.
    // Exemplo: usuario vazio, valor invalido ou moeda nao suportada.
    return res.status(400).json({
      message: error.message
    });
  }
}

module.exports = {
  processPayment: processPayment
};
