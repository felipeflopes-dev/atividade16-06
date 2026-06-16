const paymentRepository = require('../repositories/paymentRepository');

// Taxas de cada moeda aceita pelo sistema.
// Isso evita numeros magicos espalhados pelo codigo.
const TAX_RATES = {
  USD: 0.05,
  BRL: 0.1
};

function validatePayment(userId, amount, currency) {
  // Confere se o usuario enviou um identificador.
  if (!userId) {
    throw new Error('Usuario invalido');
  }

  // Confere se o valor enviado e maior que zero.
  if (amount <= 0 || Number.isNaN(amount)) {
    throw new Error('Valor invalido');
  }

  // Confere se a moeda enviada existe na lista de moedas aceitas.
  if (!TAX_RATES[currency]) {
    throw new Error('Moeda nao suportada');
  }
}

function calculateTotal(amount, currency) {
  // Pega a taxa correspondente a moeda enviada pelo usuario.
  const taxRate = TAX_RATES[currency];

  // Calcula o valor da taxa.
  const tax = amount * taxRate;

  // Soma o valor original com a taxa para chegar ao total.
  return amount + tax;
}

function processPayment(paymentData) {
  // O service recebe os dados ja separados pelo controller.
  const userId = paymentData.userId;
  const amount = Number(paymentData.amount);
  const currency = paymentData.currency;

  // Antes de calcular ou salvar, valida se os dados podem ser usados.
  validatePayment(userId, amount, currency);

  // Depois da validacao, calcula o total do pagamento.
  const total = calculateTotal(amount, currency);

  // O pagamento aprovado e enviado para o repository salvar.
  const paymentToSave = {
    userId: userId,
    total: total,
    date: new Date()
  };

  paymentRepository.savePayment(paymentToSave);

  // Esse objeto volta para o controller e depois para o usuario.
  return {
    message: 'Pagamento aprovado',
    total: total
  };
}

module.exports = {
  processPayment: processPayment
};
