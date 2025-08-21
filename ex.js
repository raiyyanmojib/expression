function evaluateExpression(expr) {
  try {
    // Basic sanitization
    if (!/^[0-9+\-*/(). ]+$/.test(expr)) {
      throw new Error("Invalid characters in expression");
    }
    return eval(expr);
  } catch (e) {
    return "Error: " + e.message;
  }
}

// Example usage
console.log(evaluateExpression("2+3*4"));   // 14
console.log(evaluateExpression("(10+5)/3")); // 5
