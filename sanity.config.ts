import { sanityEnv } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes";

/**
 * Sanity Studio configuration.
 * Connect your Sanity project ID and dataset in .env.local when ready.
 */
const sanityConfig = {
  name: "default",
  title: "WestMount Solutions Editorial Studio",
  projectId: sanityEnv.projectId || "your-project-id",
  dataset: sanityEnv.dataset,
  basePath: "/studio",
  schema: {
    types: schemaTypes,
  },
};

export default sanityConfig;
