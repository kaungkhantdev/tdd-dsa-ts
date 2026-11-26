import { createDefaultPreset } from "ts-jest";   // not createDefaultEsmPreset

/** @type {import("jest").Config} */
export default {
  testEnvironment: "node",
  ...createDefaultPreset({
    tsconfig: {
      module: "commonjs",
      moduleResolution: "node10",
      verbatimModuleSyntax: false,
      esModuleInterop: true,
    },
  }),
};