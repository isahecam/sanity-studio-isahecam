import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: "8er7qk8g",
    dataset: "production",
  },
  deployment: {
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
    appId: "jks0mu63dqa9lwwk12mg8aif",
  },
});
