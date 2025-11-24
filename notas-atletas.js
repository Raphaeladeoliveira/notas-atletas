
class Competicao {
  constructor(atletas) {
    this.atletas = atletas;
  }

  apresentacao() {
    this.atletas.forEach(function(atleta) {

      
      let notasOrdenadas = atleta.notas.slice().sort(function(a, b) {
        return a - b;
      });

      
      let notasComputadas = notasOrdenadas.slice(1, 4);

      // Soma das notas
      let soma = 0;
      notasComputadas.forEach(function(nota) {
        soma += nota;
      });

      let media = soma / notasComputadas.length;

      
      console.log("Atleta: " + atleta.nome);
      console.log("Notas Obtidas: " + atleta.notas.join(","));
      console.log("Média Válida: " + media);
      console.log(""); 
    });
  }
}

// -----------------------
// Lista de atletas
let atletas = [
  { nome: "Cesar Abascal", notas: [10, 9.34, 8.42, 10, 7.88] },
  { nome: "Fernando Puntel", notas: [8, 10, 10, 7, 9.33] },
  { nome: "Daiane Jelinsky", notas: [7, 10, 9.5, 9.5, 8] },
  { nome: "Bruno Castro", notas: [10, 10, 10, 9, 9.5] }
];

// rodar a competição
let competicao = new Competicao(atletas);
competicao.apresentacao();
