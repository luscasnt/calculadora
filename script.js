const display = document.getElementById('display');
const operadores = ['+', '-', '*', '/', '%', '.'];

function appendToDisplay(value) {
    const atual = display.value;
    const ultimoChar = atual.slice(-1);

    if (atual === '' && operadores.includes(value)) return;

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

        if (operadores.includes(expressao.slice(-1))) {
            expressao = expressao.slice(0, -1);
        }

        if (expressao.includes('%')) {
            const regex = /(-?\d+\.?\d*)([\+\-\*\/])(\d+\.?\d*)%/;
            const match = expressao.match(regex);

            if (match) {
                const n1 = parseFloat(match[1]);
                const op = match[2];
                const n2 = parseFloat(match[3]);
                let valorPorcentagem;

                if (op === '+' || op === '-') {
                    valorPorcentagem = (n1 * n2) / 100;
                } else {
                    valorPorcentagem = n2 / 100;
                }
                expressao = `${n1}${op}${valorPorcentagem}`;
            } else {
                expressao = expressao.replace(/(\d+\.?\d*)%/g, "($1/100)");
            }
        }

        let resultado = eval(expressao);
        display.value = Number.isInteger(resultado) ? resultado : parseFloat(resultado.toFixed(8));
        
    } catch (e) {
        display.value = "Erro";
    }
}