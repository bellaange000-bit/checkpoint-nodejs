const generator = require("generate-password");

function generatePassword(length = 12) {
  return generator.generate({ length, numbers: true, symbols: true, strict: true });
}

console.log(generatePassword());
