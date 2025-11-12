import { AuthConfig } from "convex/server";

export default {
  providers: [
    {
      domain: "https://right-werewolf-3.clerk.accounts.dev/",
      applicationID: "convex",
    },
  ],
} satisfies AuthConfig;
