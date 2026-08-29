import { readFileSync, readdirSync, statSync, existsSync } from "fs";
import { join, dirname, resolve } from "path";

const root = "src";
const files = [];
function walk(dir) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    const st = statSync(p);
    if (st.isDirectory()) walk(p);
    else if (p.endsWith(".ts")) files.push(p);
  }
}
walk(root);

let broken = [];
for (const f of files) {
  const content = readFileSync(f, "utf8");
  const re = /(?:from|import)\s*\(?\s*["'](\.[^"']*)["']/g;
  let m;
  while ((m = re.exec(content))) {
    let target = resolve(dirname(f), m[1]);
    let found = false;
    const cands = [target, target + ".ts", target.replace(/\.js$/, ".ts")];
    for (const c of cands) {
      if (existsSync(c) && statSync(c).isFile()) { found = true; break; }
    }
    if (!found) broken.push(`${f}: ${m[1]}`);
  }
}
console.log(broken.length ? broken.join("\n") : "ALL IMPORTS RESOLVE");
