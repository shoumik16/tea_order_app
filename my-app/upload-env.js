
const fs = require("fs");
const dotenv = require("dotenv");
const { spawnSync } = require("child_process");

const variables = dotenv.parse(
  fs.readFileSync(".env.local")
);

for (const [key, value] of Object.entries(variables)) {
  console.log(`Uploading: ${key}`);

  const args = ["env", "add", key, "production"];

  // Server-side secrets should be marked sensitive.
  if (!key.startsWith("NEXT_PUBLIC_")) {
    args.push("--sensitive");
  }

  const result = spawnSync("vercel", args, {
    input: value + "\n",
    encoding: "utf8",
    shell: process.platform === "win32"
  });

  if (result.stdout) process.stdout.write(result.stdout);
  if (result.stderr) process.stderr.write(result.stderr);

  if (result.status !== 0) {
    console.error(`Failed uploading ${key}`);
    process.exit(1);
  }

  console.log(`Uploaded: ${key}`);
}

console.log("All environment variables uploaded!");
