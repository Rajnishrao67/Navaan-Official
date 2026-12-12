import { sanityEnv } from "./src/sanity/env";

const sanityCliConfig = {
  api: {
    projectId: sanityEnv.projectId || "your-project-id",
    dataset: sanityEnv.dataset,
  },
};

export default sanityCliConfig;
