import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { packLog } from "../failpack-demo/src/index.js";
import { estimateTokens } from "../failpack-demo/src/format.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const example = (name) => readFileSync(join(root, "failpack-demo", "examples", name), "utf8");

assert.equal(estimateTokens("abcd"), 2);
assert.equal(estimateTokens(""), 0);

const vitest = packLog(example("github-actions-vitest.log"));
assert.equal(vitest.detectedFormat, "github-actions");
assert.equal(vitest.runner, "vitest-jest");
assert.equal(vitest.failingStep, "Unit tests");
assert.equal(vitest.exitCode, 1);
assert.equal(vitest.secretsRedacted, 1);
assert.equal(vitest.input.lines, 1318);
assert.equal(vitest.outputStats.lines, 69);
assert.match(vitest.primaryError, /AssertionError: expected 89\.99 to be 90/);
assert.ok(!vitest.output.includes("ghp_"));
assert.ok(vitest.tokensSavedPercent >= 98);

const docker = packLog(example("docker-build-fail.log"));
assert.equal(docker.detectedFormat, "docker");
assert.equal(docker.failingStep, "[build 4/5] RUN npm run build");
assert.equal(docker.exitCode, 2);
assert.equal(docker.input.lines, 429);
assert.equal(docker.outputStats.lines, 41);
assert.match(docker.output, /error TS2322: Type 'string' is not assignable to type 'number'/);

const pytestRaw = example("pytest-fail.log");
assert.match(pytestRaw, /sk-demoFakePlaygroundKeyOnly1234567890abcd/);
const pytest = packLog(pytestRaw);
assert.equal(pytest.runner, "pytest");
assert.equal(pytest.exitCode, 1);
assert.ok(pytest.secretsRedacted >= 1);
assert.ok(!pytest.output.includes("sk-demoFakePlaygroundKeyOnly1234567890abcd"));
assert.match(pytest.primaryError, /AssertionError: assert '59\.97' == '65\.97'/);

const open = packLog(pytestRaw, { redact: false });
assert.equal(open.secretsRedacted, 0);
assert.ok(open.output.includes("sk-demoFakePlaygroundKeyOnly1234567890abcd"));

const tight = packLog(example("github-actions-vitest.log"), { budget: 500 });
assert.ok(estimateTokens(tight.output) <= 500);
assert.match(tight.output, /expected 89\.99 to be 90/);

const pasted = packLog("Error: playground paste path\n    at run (/w/src/app.ts:4:1)\nProcess completed with exit code 1.\n");
assert.equal(pasted.exitCode, 1);
assert.match(pasted.output, /playground paste path/);

console.log("failpack playground engine checks passed");
