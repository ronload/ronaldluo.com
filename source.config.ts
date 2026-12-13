import { remarkMdxMermaid } from "fumadocs-core/mdx-plugins";
import { defineConfig } from "fumadocs-mdx/config";
import remarkCjkFriendly from "remark-cjk-friendly/parseOnly";
import remarkJoinCjkLines from "remark-join-cjk-lines";
import linearDark from "./themes/linear-dark.json" with { type: "json" };
import linearLight from "./themes/linear-light.json" with { type: "json" };
import tokyoNightDark from "./themes/tokyo-night-dark.json" with { type: "json" };
import tokyoNightDay from "./themes/tokyo-night-day.json" with { type: "json" };

export default defineConfig({
  mdxOptions: {
    remarkPlugins: (v) => [remarkCjkFriendly, remarkJoinCjkLines, remarkMdxMermaid, ...v],
    rehypeCodeOptions: {
      themes: {
        "tokyonight-day": { ...tokyoNightDay, type: "light" },
        "tokyonight-night": { ...tokyoNightDark, type: "dark" },
        "tokyonight-storm": { ...tokyoNightDark, type: "dark" },
        "tokyonight-moon": { ...tokyoNightDark, type: "dark" },
        "catppuccin-latte": "catppuccin-latte",
        "catppuccin-frappe": "catppuccin-frappe",
        "catppuccin-macchiato": "catppuccin-macchiato",
        "catppuccin-mocha": "catppuccin-mocha",
        "rose-pine-dawn": "rose-pine-dawn",
        "rose-pine-moon": "rose-pine-moon",
        "rose-pine": "rose-pine",
        "one-light": "one-light",
        "one-dark-pro": "one-dark-pro",
        "one-dark-pro-darker": "one-dark-pro",
        "one-dark-pro-flat": "one-dark-pro",
        "one-dark-pro-mix": "one-dark-pro",
        "one-dark-pro-night-flat": "one-dark-pro",
        // Shiki never reads semanticTokenColors, and its type rejects Linear Light's object values.
        "linear-light": { ...linearLight, type: "light", semanticTokenColors: undefined },
        "linear-dark": { ...linearDark, type: "dark" },
      },
      icon: false,
      tab: false,
    },
  },
});
