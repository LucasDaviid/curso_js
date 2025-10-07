const nome = 'Lucas';
const sobrenome = 'David';
const idade = 27;
const peso = 80;
const altura = 176;

const imc = peso / ((altura / 100) * (altura / 100));
let anoNascimento = 2025 - idade - 1; //Corrigido para meu calculo de ano de nascimento

console.log(`${nome} ${sobrenome} tem ${idade} anos, pesa ${peso} kg
tem ${altura / 100} de altura e seu IMC é de ${imc.toFixed(2)}`);
console.log(`${nome} nasceu em ${anoNascimento}`);  