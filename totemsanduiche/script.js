const precosSanduiches = {
      "Hambúrguer": 8.00,
      "Cheeseburger": 9.00,
      "Frango": 10.00,
      "Vegano": 11.00
    };

    function mostrarAcompanhamentos() {
      document.getElementById("acompanhamentos").style.display = "block";
    }

    function finalizarPedido() {
      const sanduicheSelecionado = document.getElementById("sanduiche").value;
      const precoSanduiche = precosSanduiches[sanduicheSelecionado];

      const acompanhamentosSelecionados = Array.from(
        document.querySelectorAll(".opcao:checked")
      ).map(el => el.value);

      if (acompanhamentosSelecionados.length > 5) {
        alert("Você só pode escolher até 5 acompanhamentos.");
        return;
      }

      const precoAcompanhamentos = acompanhamentosSelecionados.length * 2.00;
      const valorTotal = precoSanduiche + precoAcompanhamentos;

       let resumo = `Pedido: ${sanduicheSelecionado} (R$ ${precoSanduiche.toFixed(2)})<br>`;

  if (acompanhamentosSelecionados.length > 0) {
    resumo += `Acompanhamentos: ${acompanhamentosSelecionados.join(", ")} (R$ ${precoAcompanhamentos.toFixed(2)})<br>`;
  } else {
    resumo += `Sem acompanhamentos.<br>`;
  }

  resumo += `Total a pagar: R$ ${valorTotal.toFixed(2)}`;

  document.getElementById("resumoPedido").innerHTML = resumo;
}
    