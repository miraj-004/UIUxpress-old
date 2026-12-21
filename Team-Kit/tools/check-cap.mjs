// Run with Node 24 from the UIU Express root. Copies the pricing suite and
// source into a fresh OS temporary folder. No working-tree file is edited.
import {mkdtempSync, cpSync, readFileSync, writeFileSync, rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {spawnSync} from "node:child_process";
import assert from "node:assert/strict";
const scratch = mkdtempSync(join(tmpdir(), "uiu-pricing-"));
function check(title, pass, fail) {
  const result = spawnSync(process.execPath, ["--test", "--test-reporter=tap", "tests/pricing.mjs"],
    {cwd: scratch, encoding:"utf8"});
  if (result.error) throw result.error;
  const out = result.stdout;
  console.log(title);
  console.log(out.split("\n").filter(s => /^(not ok|ok |# (pass|fail))/.test(s)).join("\n"));
  assert.equal(result.status, fail ? 1 : 0, result.stderr || out);
  assert.match(out, new RegExp("# pass " + pass + "\\b"));
  assert.match(out, new RegExp("# fail " + fail + "\\b"));
}
try {
  for (const name of ["package.json", "src", "tests"])
    cpSync(name, join(scratch,name), { recursive:true });
  const path = join(scratch,"src","pricing.js");
  const source = readFileSync(path,"utf8");
  const changed = source.replace("Math.min(25, 5 * Math.ceil(s.km))", "Math.min(20, 5 * Math.ceil(s.km))");
  assert.notEqual(source, changed, "Fee rule differs from the reviewed version. Inspect src/pricing.js.");
  check("Original cap BDT 25",3,0);
  writeFileSync(path,changed);
  check("Temporary change to BDT 20",1,2);
  writeFileSync(path,source);
  check("Original cap restored",3,0);
} finally {
  rmSync(scratch,{recursive:true,force:true});
}
