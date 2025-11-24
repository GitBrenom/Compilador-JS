# Mini Compilador JavaScript

Um compilador simples em JavaScript que implementa lexer, parser (Shunting Yard) e executor de expressões matemáticas.

## Requisitos

- Node.js (versão 12 ou superior)

## Como usar

### Modo REPL (interativo)

Execute o compilador sem argumentos para entrar no modo interativo:

```bash
node compiladorA3.js
```

Ou use o script npm:

```bash
npm start
```

No modo REPL, você pode:
- Digitar expressões matemáticas diretamente
- Atribuir valores a variáveis: `x = 10`
- Usar o comando `print`: `print x + 5`
- Digitar `exit` para sair

### Modo arquivo

Execute o compilador passando um arquivo como argumento:

```bash
node compiladorA3.js test.txt
```

## Exemplos de uso

### No modo REPL:

```
>> 2 + 3
5
>> x = 10
x = 10
>> y = 5
y = 5
>> x + y
15
>> print x * y
50
>> exit
```

### No arquivo test.txt:

```
x = 10
y = 5
z = x + y * 2
print z
print x + y
```

## Funcionalidades

- ✅ Lexer (análise léxica)
- ✅ Parser usando algoritmo Shunting Yard
- ✅ Avaliação de expressões em notação polonesa reversa (RPN)
- ✅ Suporte a variáveis
- ✅ Operadores: `+`, `-`, `*`, `/`
- ✅ Precedência de operadores
- ✅ Parênteses para agrupamento
- ✅ Comando `print`
- ✅ Comentários (linhas começando com `#`)

## Estrutura do código

1. **Lexer**: Tokeniza a entrada em números, identificadores e operadores
2. **Parser**: Converte expressões infix para notação polonesa reversa (RPN)
3. **Executor**: Avalia expressões RPN usando uma pilha
4. **ExecLine**: Processa uma linha de código (atribuição, print ou expressão)
5. **RunFile**: Executa um arquivo linha por linha
6. **REPL**: Modo interativo de leitura-avaliação-impressão


