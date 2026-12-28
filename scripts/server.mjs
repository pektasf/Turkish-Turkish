// Set the mode before loading dotenv, Vite or any server modules.
const mode = process.argv[2];
if (mode !== "development" && mode !== "production") {
  throw new Error("Expected development or production server mode");
}
process.env.NODE_ENV = mode;
if (mode === "development") {
  await import("../server/_core/index.ts");
} else {
  await import("../dist/index.js");
}
