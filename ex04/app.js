let filmes = ["pixar", "dysney", "ccc"];

console.log(filmes);

filmes.push("matrix");



filmes[1] = "invocaçao do  mal";
    console.log(filmes);

    filmes.pop ();

    filmes.unshift(filmes);

    // Quero remover o primeiro item do array
filmes.shift();
console.log(filmes);

// Quero saber o tamanho do array
console.log("Tamanho do array: " + filmes.length);

// Quero saber a posição de um item no array
console.log("Posição do filme: " + filmes.indexOf("Inception"));

// Quero remover um item específico do array
let indice = filmes.indexOf("Pulp Fiction");
if (indice !== -1) {
  filmes.splice(indice, 1);
}
console.log(filmes);

