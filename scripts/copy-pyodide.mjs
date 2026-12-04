import fs from "node:fs";
import path from "node:path";

const source = path.resolve("node_modules", "pyodide");
const target = path.resolve("public", "pyodide");
fs.mkdirSync(target, { recursive: true });
for (const name of fs.readdirSync(source)) {
  if (/^(pyodide|python_stdlib|packages)\b|\.wasm$/.test(name) || name === "pyodide-lock.json") {
    fs.copyFileSync(path.join(source, name), path.join(target, name));
  }
  fs.copyFileSync(
    path.resolve("node_modules", "typescript", "lib", "typescript.js"),
    path.resolve("public", "typescript.js"),
  );
}
