     function calcularPCD(total, pcd) {
      if (isNaN(total) || isNaN(pcd)) {
        return "Por favor, insira números válidos.";
      }

     const percentual = (pcd / total) * 100;
      return (
        "Total de alunos: " + total + "\n" +
        "Alunos PCD: " + pcd + "\n" +
        "Percentual de PCD: " + percentual.toFixed(2) + "%"
      );
    }

    function mostrarResultado() {
      const total = parseInt(document.getElementById("total").value);
      const pcd = parseInt(document.getElementById("pcd").value);
      const resultado = calcularPCD(total, pcd);
      document.getElementById("saida").value = resultado;
    }
