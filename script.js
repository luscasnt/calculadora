const display = document.getElementById('display');
const operadores = ['+', '-', '*', '/', '%', '.'];

function appendToDisplay(value) {
    const atual = display.value;
    const ultimoChar = atual.slice(-1);

    // Bloqueio: Não permite começar com operadores (exceto sinal de menos via toggle)
    if (atual === '' && operadores.includes(value)) return;

    // Bloqueio: Não repete operadores seguidos
    if (operadores.includes(ultimoChar) && operadores.includes(value)) {
        display.value = atual.slice(0, -1) + value;
        return;
    }
    display.value += value;
}

function clearDisplay() { display.value = ''; }

function deleteLast() { display.value = display.value.slice(0, -1); }

function toggleSign() {
    if (display.value === '') return;
    if (display.value.startsWith('-')) {
        display.value = display.value.substring(1);
    } else {
        display.value = '-' + display.value;
    }
}

function calculate() {
    try {
        let expressao = display.value;
        if (expressao === '') return;

        // Caso especial: Porcentagem composta (ex: 50 + 50%)
        if (expressao.includes('%')) {
            // Esta Regex separa: (Número Anterior) (Operador) (Número da Porcentagem)%
            const regex = /(-?\d+\.?\d*)([\+\-\*\/])(\d+\.?\d*)%/;
            const match = expressao.match(regex);

            if (match) {
                const n1 = parseFloat(match[1]);
                const op = match[2];
                const n2 = parseFloat(match[3]);
                let valorPorcentagem;

                if (op === '+' || op === '-') {
                    // Soma/Subtração: calcula n2% de n1
                    valorPorcentagem = (n1 * n2) / 100;
                } else {
                    // Multiplicação/Divisão: apenas converte n2% para decimal
                    valorPorcentagem = n2 / 100;
                }
                
                // Reconstrói a conta: "50 + 25"
                expressao = `${n1}${op}${valorPorcentagem}`;
            } else {
                // Caso seja apenas "50%", converte para 0.5
                expressao = expressao.replace(/(\d+\.?\d*)%/g, "($1/100)");
            }
        }

        let resultado = eval(expressao);
        
        // Arredondamento para evitar 50.00000000001
        display.value = Number.isInteger(resultado) ? resultado : parseFloat(resultado.toFixed(8));
        
    } catch (e) {
        display.value = "Erro";
    }
}