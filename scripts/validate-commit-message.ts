import { readFileSync } from "node:fs";

const messageFile = process.argv[2];

if (!messageFile) {
  console.error("Usage: node scripts/validate-commit-message.ts <commit-message-file>");
  process.exit(2);
}

const message = readFileSync(messageFile, "utf8");
const subject = message.split(/\r?\n/, 1)[0];
const conventionalCommit = /^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\([a-z0-9][a-z0-9-]*\))?: (.+)$/;
const [, , , description] = conventionalCommit.exec(subject) ?? [];
const fail = (reason: string): never => {
  console.error(`Invalid commit message: "${subject}"`);
  console.error(reason);
  process.exit(1);
};

// Git writes these subjects itself
if (/^(Merge|Revert) /.test(subject)) process.exit(0);

if (!description) fail("Expected: type(scope): description, for example: fix(gallery): keep lightbox focus");

if (description.length > 72) fail(`Description is ${description.length} characters, the limit is 72.`);

if (/^co-authored-by:/im.test(message)) fail("Co-Authored-By trailers are not allowed.");