import { sanityEnv } from "./src/sanity/env";

const sanityCliConfig = {
  api: {
    projectId: sanityEnv.projectId || "kkbgjb6v",
    dataset: sanityEnv.dataset,
  },
};

export default sanityCliConfig;
