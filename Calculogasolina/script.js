function calcularCusto(distancia, consumo, preco, pessoas) {
      if (distancia <= 0 || consumo <= 0 || preco <= 0 || pessoas <= 0) {
        return "Por favor, preencha todos os campos com valores válidos.";
      }

      const litros = distancia / consumo;
      const custoTotal = litros * preco;
      const valorPorPessoa = custoTotal / pessoas;

      return (
        "Custo total da gasolina: R$ " + custoTotal.toFixed(2) + "\n" +
        "Valor por pessoa: R$ " + valorPorPessoa.toFixed(2)
      );
    }

    function mostrarResultado() {
      const distancia = parseFloat(document.getElementById("distancia").value);
      const consumo = parseFloat(document.getElementById("consumo").value);
      const preco = parseFloat(document.getElementById("preco").value);
      const pessoas = parseInt(document.getElementById("pessoas").value);

      const resultado = calcularCusto(distancia, consumo, preco, pessoas);
      document.getElementById("saida").value = resultado;
    }