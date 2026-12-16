import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { sanityEnv } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes";

/**
 * Sanity Studio configuration for WestMount Solutions.
 * Project ID: kkbgjb6v · Organization ID: oaunn52g9
 */
const sanityConfig = defineConfig({
  name: "default",
  title: "WestMount Solutions Editorial Studio",
  projectId: sanityEnv.projectId || "kkbgjb6v",
  dataset: sanityEnv.dataset,
  basePath: "/studio",
  plugins: [structureTool()],
  schema: {
    types: schemaTypes,
  },
});

export default sanityConfig;
