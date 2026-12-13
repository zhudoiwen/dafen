import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default {
  ...defineCloudflareConfig({}),
  // Avoid calling `bun run build` here: that script is this OpenNext build.
  buildCommand: "bun run build:next",
};
