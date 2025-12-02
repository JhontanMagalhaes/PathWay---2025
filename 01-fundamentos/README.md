# Fundamentos

## var-const-let.js

Declaração de variáveis em JavaScript.

| Keyword | Escopo | Hoisting | Reatribuição |
| ------- | ------ | -------- | ------------ |
| `var`   | Função | Sim      | Sim          |
| `let`   | Bloco  | TDZ      | Sim          |
| `const` | Bloco  | TDZ      | Não          |

## hoisting.js

Içamento de declarações para o topo do escopo.

- `var`: içada como `undefined`
- `function`: completamente içada
- `let`/`const`: Temporal Dead Zone

## coercion.js

Conversão de tipos implícita e explícita.

- `==`: comparação com coerção
- `===`: comparação estrita (recomendado)
