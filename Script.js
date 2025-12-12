const cadastroFuncionario = [
    { nome: "Jailma", cargo: "Diretora", salario: 5000 },
    { nome: "Victor", cargo: "Vendedor", salario: 2500 },
    { nome: "Joane", cargo: "Esteticista", salario: 3000 },
    { nome: "Júnior", cargo: "Segurança", salario: 1500 }
];

const limiteDeCorte = 2500;

const analisarSalarios = (lista, limiteSalarial) => {
    let salarioAcima = 0;
    let salarioAbaixo = 0;
    lista.forEach(funcionario => {
        if (funcionario.salario >= limiteSalarial) {
            salarioAcima ++;
        } else {
            salarioAbaixo ++;
        };
    });
    return {
        acima: salarioAcima,
        abaixo: salarioAbaixo
    };
}

const totalSalarios = analisarSalarios(cadastroFuncionario, limiteDeCorte);
console.log(`O total de funcionários com o salário acima de ${limiteDeCorte}: ${totalSalarios.acima}.`);
console.log(`O total de funcionários com o salário abaixo de ${limiteDeCorte}: ${totalSalarios.abaixo}.`);