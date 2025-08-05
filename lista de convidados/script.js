  const convidados = [];

    function adicionar() {
      let nome = document.getElementById("nomeInput").value.trim();

      if (nome === "") {
        alert("Digite um nome válido.");
        return;
      }

      if (convidados.length >= 10) {
        alert("A lista já está cheia.");
        return;
      }

      convidados.push(nome);
      alert("Convidado adicionado: " + nome);
      document.getElementById("nomeInput").value = "";
    }

    function remover() {
      const nome = prompt("Digite o nome a ser removido:");
      if (!nome) {
        return;
      }

      let i = 0;
      while (i < convidados.length) {
        if (convidados[i] === nome) {
          convidados.splice(i, 1);
          alert("Convidado removido: " + nome);
          return;
        }
        i = i + 1;
      }

      alert("Nome não encontrado.");
    }

    function mostrar() {
      const listaDiv = document.getElementById("listaConvidados");
      listaDiv.textContent = "";

      if (convidados.length === 0) {
        listaDiv.textContent = "A lista está vazia.";
        return;
      }


      const lista = document.createElement("ol");

      let k = 0;
      while (k < convidados.length) {
        const item = document.createElement("li");
        item.textContent = convidados[k];
        lista.appendChild(item);
        k = k + 1;
      }

      listaDiv.appendChild(lista);
    }