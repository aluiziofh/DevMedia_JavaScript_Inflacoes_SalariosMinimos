import entradaDados from 'readline-sync';

let salarios = [
    { ano: 2010, salario: 510.00 },
    { ano: 2011, salario: 545.00 },
    { ano: 2012, salario: 622.00 },
    { ano: 2013, salario: 678.00 },
    { ano: 2014, salario: 724.00 },
    { ano: 2015, salario: 788.00 },
    { ano: 2016, salario: 880.00 },
    { ano: 2017, salario: 937.00 },
    { ano: 2018, salario: 954.00 },
    { ano: 2019, salario: 998.00 },
    { ano: 2020, salario: 1045.00 },
]

let inflacoes = [
    { ano: 2010, inflacao: 5.91 },
    { ano: 2011, inflacao: 6.50 },
    { ano: 2012, inflacao: 5.84 },
    { ano: 2013, inflacao: 5.91 },
    { ano: 2014, inflacao: 6.41 },
    { ano: 2015, inflacao: 10.67 },
    { ano: 2016, inflacao: 6.29 },
    { ano: 2017, inflacao: 2.95 },
    { ano: 2018, inflacao: 3.75 },
    { ano: 2019, inflacao: 4.31 },
    { ano: 2020, inflacao: 4.52 },
]

console.log(" #################### APP Salários e Inflação entre 2010 e 2020 #################### \n");
console.log("Escolha uma das alternativas abaixo: \n");
console.log("1 - Listar todos os salários entre 2010 e 2020");
console.log("2 - Listar a inflação entre 2010 e 2020");
console.log("3 - Comparação entre o percentual de aumento salarial e o IPCA.");
console.log("0 - Sair");

let escolha = entradaDados.question("Digite o numero equivalente a sua escolha: ");
while (escolha < "0" || escolha > "3") {
    console.log("Escolha inválida!");
    escolha = entradaDados.question("Digite o numero equivalente a sua escolha: ");
}
let label_ano = "Ano: ";
let label_salario = "Salário mínimo: ";
let label_inflacao = "Inflação IPCA: ";

switch (escolha) {
    case "1":
        for (let i = 0; i < salarios.length; i++) {
            console.log("\n");
            console.log(label_ano.padEnd(30, '.') + salarios[i].ano);
            console.log(label_salario.padEnd(30, '.') + "R$ " + salarios[i].salario.toFixed(2).replace(".", ","));
        }
        break;
    case "2":
        for (let i = 0; i < inflacoes.length; i++) {
            console.log("\n");
            console.log(label_ano.padEnd(30, '.') + inflacoes[i].ano);
            console.log(label_inflacao.padEnd(30, '.') + inflacoes[i].inflacao.toFixed(2).replace(".", ",") + "%");
        }
        break;
    case "3":
        let crescimento_salarial = 0;
        let label_crescimento = "Crescimento salarial: ";
        for (let i = 0; i < salarios.length; i++) {
            if (i == 0) {
                let salarioAnterior = 0;
            } else {
                let salarioAnterior = salarios[i - 1].salario;
                crescimento_salarial = ((salarios[i].salario - salarioAnterior) / salarioAnterior) * 100;
            }
            console.log("\n");
            console.log(label_ano.padEnd(30, '.') + salarios[i].ano);
            console.log(label_salario.padEnd(30, '.') + "R$ " + salarios[i].salario.toFixed(2).replace(".", ","));
            console.log(label_crescimento.padEnd(30, '.') + crescimento_salarial.toFixed(2).replace(".", ",") + "%");
            console.log(label_inflacao.padEnd(30, '.') + inflacoes[i].inflacao.toFixed(2).replace(".", ",") + "%");
        }
    case "0":
        break;
}

console.log("\n");
console.log("Finalizando app ...");
console.log("\n");