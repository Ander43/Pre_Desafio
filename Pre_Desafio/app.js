// alert("Estou aprendendo JavaScript");

// Pede o nome da pessoa e guarda na variável
//let nomeUsuario = prompt("Digite seu nome");

// Pede a idade da pessoa e guarda na variável
//let idadeUsuario = prompt("Digite sua idade");

//let temPao = prompt("Você tem pão em casa? Responda com sim ou não");

//if (temPao === "sim") {
//    alert("Fazer sanduíche");
//} else {
//    alert("Fazer miojo");
//} 


// Pede informações ao 

alert("Estou aprendendo JavaScript");

let nomeUsuario = prompt("Digite seu nome");
let idadeUsuario = prompt("Digite sua idade");
let temPao = prompt("Você tem pão em casa? Responda com sim ou não");
let resultado = "";
if (temPao.toLowerCase() === "sim") {
    resultado = "Fazer sanduíche";
} else {
    resultado = "Fazer miojo";
}

let saida = document.getElementById("saida");
saida.innerHTML = `
    <p><strong>Nome:</strong> ${nomeUsuario}</p>
    <p><strong>Idade:</strong> ${idadeUsuario}</p>
    <p><strong>Resultado:</strong> ${resultado}</p>
`;