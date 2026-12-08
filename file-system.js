const fs = require("fs");
const path = require("path");

const file = path.join(__dirname, "welcome.txt");

fs.writeFile(file, "Hello Node\n", (err) => {
  if (err) throw err;
  // L'énoncé cite "hello.txt" à la lecture : on relit le fichier créé, welcome.txt.
  fs.readFile(file, "utf8", (err, data) => {
    if (err) throw err;
    console.log(data);
  });
});
