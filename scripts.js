// Classe que representa o estacionamento
class Parquimetro {
  constructor(valor) {
    this.valor = valor;
    this.tempo = 0;
    this.troco = 0;
  }

  calcular() {
    if (this.valor < 1) {
      return "Valor insuficiente";
    }

    if (this.valor >= 1 && this.valor < 1.75) {
      this.tempo = 30; // minutos
      this.troco = this.valor - 1;
    } else if (this.valor >= 1.75 && this.valor < 3) {
      this.tempo = 60; // minutos
      this.troco = this.valor - 1.75;
    } else {
      this.tempo = 120; // minutos
      this.troco = this.valor - 3;
    }

    return `Tempo: ${this.tempo} minutos<br>Troco: R$${this.troco.toFixed(2)}`;
  }
}

// Função chamada pelo botão no HTML
function calcular() {
  const valorInput = document.getElementById("valor").value;
  const valor = parseFloat(valorInput);

  if (isNaN(valor)) {
    document.getElementById("resultado").innerHTML = "Por favor, insira um valor válido.";
    return;
  }

  const parquimetro = new Parquimetro(valor);
  document.getElementById("resultado").innerHTML = parquimetro.calcular();
}

// 🔄 Limpar resultado quando o campo for apagado
document.getElementById("valor").addEventListener("input", function () {
  if (this.value === "") {
    document.getElementById("resultado").innerHTML = "";
  }
});
