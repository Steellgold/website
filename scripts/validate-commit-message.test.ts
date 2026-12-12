import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("./validate-commit-message.ts", import.meta.url));

test("accepts conventional commits and rejects the rest", () => {
  const directory = mkdtempSync(join(tmpdir(), "commit-message-"));
  const file = join(directory, "message");
  const status = (message: string) => {
    writeFileSync(file, message);
    return spawnSync(process.execPath, ["--experimental-strip-types", script, file]).status;
  };

  try {
    assert.equal(status("feat(gallery): add photo"), 0);
    assert.equal(status("chore: tidy up"), 0);
    assert.equal(status("Merge branch 'stable'"), 0);
    assert.equal(status("update stuff"), 1);
    assert.equal(status("feat(Gallery): add photo"), 1);
    assert.equal(status(`fix(ui): ${"a".repeat(73)}`), 1);
    assert.equal(status("fix(ui): button\n\nCo-Authored-By: Someone <a@b.c>"), 1);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});