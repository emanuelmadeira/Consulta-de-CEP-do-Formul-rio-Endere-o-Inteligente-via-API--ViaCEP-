document.getElementById("cep").addEventListener("blur", function () {

    let cep = this.value.replace(/\D/g, "");
    let erroMsg = document.getElementById("erro");
    erroMsg.textContent = ""; 

    if (cep.length !== 8) {
        erroMsg.textContent = "CEP inválido! Digite 8 números.";
        return;
    }

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(response => response.json())
        .then(data => {

            if (data.erro) {
                erroMsg.textContent = "CEP não encontrado!";
                limparCampos();
                return;
            }

            document.getElementById("logradouro").value = data.logradouro;
            document.getElementById("bairro").value = data.bairro;
            document.getElementById("cidade").value = data.localidade;
            document.getElementById("uf").value = data.uf;

        })
        .catch(() => {
            erroMsg.textContent = "Erro ao consultar API ViaCEP.";
        });
});

function limparCampos() {
    document.getElementById("cep").value = "";
    document.getElementById("logradouro").value = "";
    document.getElementById("bairro").value = "";
    document.getElementById("cidade").value = "";
    document.getElementById("uf").value = "";
    document.getElementById("erro").textContent = "";
}
