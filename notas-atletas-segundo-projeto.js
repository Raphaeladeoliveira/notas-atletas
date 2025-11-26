class Atletas{
    constructor(nome, idade, peso, altura, notas){
        this.nome = nome;
        this.idade = idade;
        this.peso = peso;
        this.altura = altura;
        this.notas = notas;
    }

    calculaCategoria(){
        const idade = this.idade;

        if (idade >= 9 && idade <= 11) {
            return "Infantil";
        } else if (idade === 12 || idade === 13) {
            return "Juvenil";
        } else if (idade === 14 || idade === 15) {
            return "Intermediário";
        } else if (idade >= 16 && idade <= 30) {
            return "Adulto";
        }else {
            return "Sem categoria";
        }
    }

    calculaImc(){
        return this.peso / (this.altura * this.altura);
    }

    calculaMediaValida(){
        let notas = this.notas.slice().sort((a, b) => a - b);

    // remove menor e maior
    notas.shift();
    notas.pop();

    // soma e média
    return notas.reduce((s, n) => s + n, 0) / notas.length;
    }

    obtemNomeAtleta(){
        return this.nome;
    }

    obtemIdadeAtleta(){
        return this.idade
    }

    obtemPesoAtleta(){
        return this.peso
    }

    obtemNotasAtleta(){
        return this.notas
    }

    obtemCategoria(){
        return this.calculaCategoria();
    }

    obtemImc(){
        return this.calculaImc();
    }

    obtemMediaValida(){
        return this.calculaMediaValida();
    }
}

const atleta = new Atletas(
    "Cesar Abascal",
    30,
    80,
    1.70,
    [10, 9.34, 8.42, 10, 7.88]
);


console.log("Nome:", atleta.obtemNomeAtleta());
console.log("Idade:", atleta.obtemIdadeAtleta());
console.log("Peso:", atleta.obtemPesoAtleta());
console.log("Altura:", atleta.altura);
console.log("Notas:", atleta.obtemNotasAtleta());
console.log("Categoria:", atleta.obtemCategoria());
console.log("IMC:", atleta.obtemImc());
console.log("Média válida:", atleta.obtemMediaValida());

