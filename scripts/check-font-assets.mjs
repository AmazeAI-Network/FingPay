import fs from "node:fs";

const html = fs.readFileSync(new URL("../client/index.html", import.meta.url), "utf8");
const css = fs.readFileSync(new URL("../client/src/index.css", import.meta.url), "utf8");

const checks = [
  ["index.html has no Google Fonts CSS runtime dependency", !html.includes("fonts.googleapis.com")],
  ["index.html preloads WOFF2 assets", (html.match(/type=\"font\/woff2\"/g) ?? []).length >= 2],
  ["CSS declares WOFF2 font faces", (css.match(/format\([\"']woff2[\"']\)/g) ?? []).length >= 2],
  ["CSS has no legacy font formats", !/format\([\"'](?:truetype|opentype|ttf|otf)[\"']\)/i.test(css)],
  ["CSS uses local FingPay family tokens", css.includes('"FingPay Sans"') && css.includes('"FingPay Display"')],
  ["CSS has no stale Inter/Sora family declarations", !/font-family:\s*[\"'](?:Inter|Sora)[\"']/i.test(css)],
];

const failures = checks.filter(([, passed]) => !passed);
for (const [label, passed] of checks) console.log(`${passed ? "PASS" : "FAIL"} ${label}`);
if (failures.length) process.exit(1);
