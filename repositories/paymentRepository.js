function savePayment(payment) {
  // Aqui o repository recebe o pagamento ja validado e calculado pelo service.
  console.log('Salvando pagamento de ' + payment.userId + ' no valor de ' + payment.total);

  // Em um sistema real, aqui ficaria o codigo de acesso ao banco de dados.
  // Neste exemplo, usamos apenas o console para mostrar que o dado chegou ate a camada de dados.
}

module.exports = {
  savePayment: savePayment
};
