export function evaluateMath(expression) {
  const tokens = expression.match(/\d+(\.\d+)?|[+\-*/^()]/g);
  if (!tokens) throw new Error("Invalid expression");

  let pos = 0;

  const peek = () => tokens[pos];
  const consume = () => tokens[pos++];


  // + -
  function parseExpression() {
    let left = parseTerm();
    while (peek() === "+" || peek() === "-") {
      const op = consume();
      const right = parseTerm();
      left = op === "+" ? left + right : left - right;
    }
    return left;
  }

  // * /
  function parseTerm() {
    let left = parseUnary();
    while (peek() === "*" || peek() === "/") {
      const op = consume();
      const right = parseUnary();
      if (op === "/" && right === 0) throw new Error("Division by zero");
      left = op === "*" ? left * right : left / right;
    }
    return left;
  }

  // unary -
  function parseUnary() {
    if (peek() === "-") {
      consume();
      return -parseUnary();
    }
    return parsePower();
  }

  // ^
  function parsePower() {
    let base = parsePrimary();
    if (peek() === "^") {
      consume();
      const exponent = parseUnary(); // Allows negative exponents like 2^-3
      return Math.pow(base, exponent); // Or: base ** exponent
    }
    return base;
  }

  // n ()
  function parsePrimary() {
    const token = peek();

    if (token === "(") {
      consume();
      const value = parseExpression();
      if (consume() !== ")") throw new Error("Mismatched parentheses");
      return value;
    }

    if (!isNaN(token)) {
      consume();
      return parseFloat(token);
    }

    throw new Error(`Unexpected token: ${token}`);
  }

  const result = parseExpression();
  if (pos < tokens.length) {
    throw new Error(`Unexpected token: ${peek()}`);
  }
  return result;
}