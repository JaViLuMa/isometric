import { copyFile } from "node:fs/promises";

const source = new URL(import.meta.resolve("isometric-core/isometric.css"));
const destination = new URL("../dist/isometric.css", import.meta.url);

await copyFile(source, destination);
