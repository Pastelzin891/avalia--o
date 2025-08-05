 function calcularVenda() {
      const valor = parseFloat(document.getElementById("valorVenda").value);
      const forma = document.getElementById("formaPagamento").value;

      if (isNaN(valor) || valor <= 0) {
        return document.getElementById("resultado").innerText = "Digite um valor válido.";
      }

      const valorFinal = aplicarDesconto(valor, forma);

      const confirma = confirm("O valor final da venda é R$ " + valorFinal.toFixed(2) + ". Deseja confirmar a venda?");

      if (confirma) {
        document.getElementById("confirmacao").textContent = " Venda realizada com sucesso!";
      } else {
        document.getElementById("confirmacao").textContent = " Venda cancelada.";
      }
    }

    function aplicarDesconto(valor, forma) {
      if (forma === "dinheiro") {
        return valor - (valor * 0.05);
      }
      return valor;
    }