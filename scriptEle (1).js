const nome = "Ana";
const idade = 16;
const turma = "2o Ano A";
const notas = [8.0, 7.5, 9.0, 6.5];
const codigoDisciplina = 1;


console.log("=== DADOS DO ALUNO ===");
console.log("Nome:", nome);
console.log("Idade:", idade);
console.log("Turma:", turma);

console.log("\n=== NOTAS COM FOR ===");
for (let i = 0; i < notas.length; i++) {
    console.log(`Nota ${i + 1}: ${notas[i]}`);
}

console.log("\n=== NOTAS COM FOR...OF ===");
let contadorNotas = 1;
for (const nota of notas) {
    console.log(`Nota ${contadorNotas}: ${nota}`);
    contadorNotas++;
}

let soma = 0;
for (const nota of notas) {
    soma += nota;
}

const media = soma / notas.length;

console.log("\n=== MÉDIA ===");
console.log("Média:", media.toFixed(2));

console.log("\n=== SITUAÇÃO ===");

let informacao = '' 

let genero = "o"
if(nome[(nome.length -1)] == 'a'){
    genero = "a"
}
    


if (media >= 7) {
    informacao =  'aprovad'+genero
} else if (media >= 5) {
    informacao = "Recuperação"
} else {
    informacao = 'Reprovad'+genero
    
}

console.log(informacao);



console.log("\n=== CONCEITO ===");
if (media >= 9) {
    console.log("Conceito A");
} else if (media >= 7) {
    console.log("Conceito B");
} else if (media >= 5) {
    console.log("Conceito C");
} else {
    console.log("Conceito D");
}

console.log("\n=== NOTAS ===");
let menor = notas[0]
let maior =  menor
let notas_acima = 0
for (const nota of notas){
    if(maior < nota){
        maior = nota 
    }
    if(menor > nota){
        menor = nota
    }
    if(nota >= 7){
        notas_acima ++
    }
};

console.log("Menor Nota: "+ menor)
console.log("Maior Nota: "+maior)
console.log("Notas Acima da Media: "+notas_acima)


console.log("\n=== DISCIPLINA ===");
switch (codigoDisciplina) {
    case 1:
        console.log("Matemática");
        break;
    case 2:
        console.log("Português");
        break;
    case 3:
        console.log("História");
        break;

    default:
        console.log("Outra disciplina");
}

console.log("\n=== PARABENIZAÇÃO ===");
console.log('\nParabéns, '+nome+', você foi '+informacao+'!')



// Idade
if(idade < 0 || idade > 120){
    console.log('\nIdade inválida')
}

console.log("\n=== TABUADA ===\n");
for (let index = 1; index <= 50; index++) {
    console.log(5+' x '+index+' = '+(5*index))
    
}




