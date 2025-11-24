const fs = require("fs");

const readline = require("readline");



// --------------------------------------

// 1) LEXER

// --------------------------------------

function lexer(line) {

    const tokens = [];

    const regex = /\s*(?:(\d+)|([a-zA-Z_]\w*)|(\+|\-|\*|\/|\(|\)|=)|(.*))/y;

    let match;

    regex.lastIndex = 0;



    while ((match = regex.exec(line)) !== null) {

        const [_, number, ident, op, bad] = match;



        if (number) tokens.push({ type: "NUMBER", value: number });

        else if (ident) tokens.push({ type: "IDENT", value: ident });

        else if (op) tokens.push({ type: op, value: op });

        else if (bad && bad.trim() !== "") {

            throw new Error(`Caractere inválido: ${bad}`);

        }

    }

    return tokens;

}



// --------------------------------------

// 2) PARSER (Shunting Yard)

// --------------------------------------

const PRECEDENCE = { "+": 1, "-": 1, "*": 2, "/": 2 };



function infixToRPN(tokens) {

    const output = [];

    const stack = [];



    for (const token of tokens) {

        let { type } = token;



        if (type === "NUMBER" || type === "IDENT") {

            output.push(token);

        } else if (PRECEDENCE[type]) {

            while (stack.length && PRECEDENCE[stack[stack.length - 1]] >= PRECEDENCE[type]) {

                output.push({ type: stack.pop(), value: null });

            }

            stack.push(type);

        } else if (type === "(") {

            stack.push(type);

        } else if (type === ")") {

            while (stack.length && stack[stack.length - 1] !== "(") {

                output.push({ type: stack.pop(), value: null });

            }

            stack.pop();

        }

    }



    while (stack.length) {

        output.push({ type: stack.pop(), value: null });

    }



    return output;

}



// --------------------------------------

// 3) EXECUTOR DA EXPRESSÃO (via RPN)

// --------------------------------------

function evalRPN(rpn, memory) {

    const stack = [];



    for (const token of rpn) {

        let { type, value } = token;



        if (type === "NUMBER") {

            stack.push(parseInt(value));

        } else if (type === "IDENT") {

            if (!(value in memory)) {

                throw new Error(`Variável não declarada: ${value}`);

            }

            stack.push(memory[value]);

        } else if (["+","-","*","/"].includes(type)) {

            const b = stack.pop();

            const a = stack.pop();



            if (type === "+") stack.push(a + b);

            else if (type === "-") stack.push(a - b);

            else if (type === "*") stack.push(a * b);

            else if (type === "/") stack.push(Math.floor(a / b));

        }

    }



    return stack[0];

}



// --------------------------------------

// 4) EXECUTAR UMA LINHA

// --------------------------------------

function execLine(line, memory) {

    line = line.trim();

    if (!line || line.startsWith("#")) return;



    // print

    if (line.startsWith("print ")) {

        const expr = line.substring(6);

        const tokens = lexer(expr);

        const rpn = infixToRPN(tokens);

        console.log(evalRPN(rpn, memory));

        return;

    }



    // atribuição

    if (line.includes("=")) {

        const [left, right] = line.split("=");

        const varName = left.trim();

        const tokens = lexer(right);

        const rpn = infixToRPN(tokens);

        const val = evalRPN(rpn, memory);

        memory[varName] = val;

        console.log(`${varName} = ${val}`);

        return;

    }



    // expressão pura

    const tokens = lexer(line);

    const rpn = infixToRPN(tokens);

    console.log(evalRPN(rpn, memory));

}



// --------------------------------------

// 5) MODO ARQUIVO

// --------------------------------------

function runFile(path) {

    const memory = {};

    const lines = fs.readFileSync(path, "utf8").split("\n");



    lines.forEach((line, idx) => {

        try {

            execLine(line, memory);

        } catch (err) {

            console.log(`Erro linha ${idx + 1}: ${err.message}`);

        }

    });

}



// --------------------------------------

// 6) REPL (modo terminal interativo)

// --------------------------------------

function repl() {

    console.log("Mini-Compilador JS | 'exit' para sair.");



    const memory = {};

    const rl = readline.createInterface({

        input: process.stdin,

        output: process.stdout

    });



    function loop() {

        rl.question(">> ", (line) => {

            if (line === "exit") return rl.close();

            try {

                execLine(line, memory);

            } catch (err) {

                console.log("Erro:", err.message);

            }

            loop();

        });

    }



    loop();

}



// --------------------------------------

// MAIN

// --------------------------------------

if (process.argv.length > 2) {

    runFile(process.argv[2]);

} else {

    repl();

}


