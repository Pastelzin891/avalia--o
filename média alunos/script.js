 const alunos = [];

    function cadastrarAluno() {
      const nome = document.getElementById("nome").value.trim();
      const nota1 = parseFloat(document.getElementById("nota1").value);
      const nota2 = parseFloat(document.getElementById("nota2").value);
      const nota3 = parseFloat(document.getElementById("nota3").value);

      if (nome === "" || isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
        alert("Preencha todos os campos corretamente.");
        return;
      }

      const media = (nota1 + nota2 + nota3) / 3;
      let status = "";

      if (media >= 7) {
        status = "Aprovado";
      } else if (media >= 4) {
        status = "Em Recuperação";
      } else {
        status = "Reprovado";
      }

      alunos.push({
        nome: nome,
        media: media.toFixed(2),
        status: status
      });

      alert("Aluno cadastrado!");

      document.getElementById("nome").value = "";
      document.getElementById("nota1").value = "";
      document.getElementById("nota2").value = "";
      document.getElementById("nota3").value = "";
    }

    function mostrarRelatorio() {
      const area = document.getElementById("relatorio");

      if (alunos.length === 0) {
        area.textContent = "Nenhum aluno cadastrado.";
        return;
      }

      let texto = "Relatório de Alunos:\n\n";

      let i = 0;
      while (i < alunos.length) {
        texto += "Nome: " + alunos[i].nome +
                 "\nMédia: " + alunos[i].media +
                 "\nStatus: " + alunos[i].status + "\n\n";
        i++;
      }

      area.textContent = texto;  }