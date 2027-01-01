import type { MetadataRoute } from "next";
import { SITE_URL } from "../lib/site-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
      },
      // Preserve existing crawler rules independently of OAI-SearchBot.
      {
        userAgent: [
          "GPTBot", 
          "ChatGPT-User", 
          "Google-Extended", 
          "Anthropic-ai", 
          "PerplexityBot",
          "ClaudeBot"
        ],
        allow: "/",
      }
    ],
    sitemap: SITE_URL + "/sitemap.xml",
  };
}
