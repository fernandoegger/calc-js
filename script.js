const display = document.getElementById("display");

const numeros = [
    "zero", "um", "dois", "tres",
    "quatro", "cinco", "seis",
    "sete", "oito", "nove"
];

const operadores = {
    mais: "+",
    menos: "-",
    multi: "×",
    divisao: "÷"
};

let expressao = "";           // Expressão completa que aparece na tela
let valorAtual = "0";         // Número sendo digitado no momento
let resultadoAcumulado = null; // Resultado das operações anteriores
let operadorPendente = null;  // Último operador clicado
let aguardandoNovoNumero = false; // Se deve iniciar novo número

// Atualiza o display com a expressão completa
function atualizarDisplay() {
    if (expressao && !aguardandoNovoNumero) {
        display.textContent = expressao + valorAtual;
    } else if (expressao) {
        display.textContent = expressao;
    } else {
        display.textContent = valorAtual;
    }
}

function calcular(a, operador, b) {
    switch (operador) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "×":
            return a * b;
        case "÷":
            return b === 0 ? "Erro" : a / b;
        default:
            return b;
    }
}

numeros.forEach((id, index) => {
    document.getElementById(id).addEventListener("click", () => {
        // Se acabou de apertar um operador, começa novo número
        if (aguardandoNovoNumero) {
            valorAtual = index.toString();
            aguardandoNovoNumero = false;
        } else if (valorAtual === "0") {
            // Substitui o zero inicial
            valorAtual = index.toString();
        } else {
            // Concatena o dígito
            valorAtual += index.toString();
        }
        atualizarDisplay();
    });
});
document.getElementById("ponto").addEventListener("click", () => {
    // Inicia novo número com "0." se acabou de clicar operador
    if (aguardandoNovoNumero) {
        valorAtual = "0.";
        aguardandoNovoNumero = false;
    } else if (!valorAtual.includes(".")) {
        valorAtual += ".";
    }
    atualizarDisplay();
});

Object.keys(operadores).forEach(id => {
    document.getElementById(id).addEventListener("click", () => {
        const operador = operadores[id];
        
        // Se tem operação pendente, calcula antes de continuar
        if (operadorPendente !== null && !aguardandoNovoNumero) {
            const resultado = calcular(
                resultadoAcumulado,
                operadorPendente,
                parseFloat(valorAtual)
            );
            
            if (resultado === "Erro") {
                valorAtual = "Erro";
                expressao = "";
                resultadoAcumulado = null;
                operadorPendente = null;
                atualizarDisplay();
                return;
            }
            
            resultadoAcumulado = resultado;
            valorAtual = resultado.toString();
        } else {
            // Primeira operação, salva o número atual
            resultadoAcumulado = parseFloat(valorAtual);
        }
        
        // Adiciona à expressão
        expressao += valorAtual + operador;
        operadorPendente = operador;
        aguardandoNovoNumero = true;
        atualizarDisplay();
    });
});


document.getElementById("igual").addEventListener("click", () => {
    // Se não tem operação pendente, não faz nada
    if (operadorPendente === null) {
        return;
    }
    
    // Processa o valor atual
    let valorFinal = valorAtual;
    
    // Calcula o resultado final
    const resultado = calcular(
        resultadoAcumulado,
        operadorPendente,
        parseFloat(valorFinal)
    );
    
    if (resultado === "Erro") {
        display.textContent = "Erro";
        expressao = "";
        valorAtual = "0";
        resultadoAcumulado = null;
        operadorPendente = null;
        return;
    }
    
    // Exibe o resultado
    expressao = "";
    valorAtual = resultado.toString();
    resultadoAcumulado = null;
    operadorPendente = null;
    aguardandoNovoNumero = true;
    atualizarDisplay();
});

document.getElementById("apagar").addEventListener("click", () => {
    // Reseta tudo para o estado inicial
    expressao = "";
    valorAtual = "0";
    resultadoAcumulado = null;
    operadorPendente = null;
    aguardandoNovoNumero = false;
    atualizarDisplay();
});