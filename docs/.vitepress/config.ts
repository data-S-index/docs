import { defineConfig } from "vitepress";
import texmath from "markdown-it-texmath";
import katex from "katex";
import { mermaidPlugin } from "./plugins/vitepress-mermaid";

// https://vitepress.dev/reference/site-config

export default defineConfig({
  title: "Scholar Data Documentation",
  description: "Documentation for Scholar Data",
  cleanUrls: true,
  transformHead({ pageData, siteData }) {
    const title =
      pageData.frontmatter.hero?.name && pageData.frontmatter.layout === "home"
        ? siteData.title
        : pageData.title || siteData.title;
    const description =
      pageData.description ||
      pageData.frontmatter.hero?.tagline ||
      siteData.description;

    const params = new URLSearchParams({
      title,
      description,
      app: "scholar-data-docs",
      org: "scholar-data",
    });
    const image = `https://kalai.fairdataihub.org/api/generate?${params}`;

    return [
      ["meta", { property: "og:type", content: "website" }],
      ["meta", { property: "og:title", content: title }],
      ["meta", { property: "og:description", content: description }],
      ["meta", { property: "og:image", content: image }],
      ["meta", { property: "og:image:width", content: "1200" }],
      ["meta", { property: "og:image:height", content: "630" }],
      ["meta", { name: "twitter:card", content: "summary_large_image" }],
      ["meta", { name: "twitter:title", content: title }],
      ["meta", { name: "twitter:description", content: description }],
      ["meta", { name: "twitter:image", content: image }],
    ];
  },
  markdown: {
    config: (md) => {
      md.use(texmath, {
        engine: katex,
        delimiters: "dollars",
      });
      md.use(mermaidPlugin);
    },
  },
  head: [
    [
      "link",
      {
        rel: "icon",
        type: "image/png",
        href: "/favicon-96x96.png",
        sizes: "96x96",
      },
    ],
    [
      "link",
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/favicon.svg",
      },
    ],
    [
      "link",
      {
        rel: "shortcut icon",
        href: "/favicon.ico",
      },
    ],
    [
      "link",
      {
        rel: "apple-touch-icon",
        sizes: "180x180",
        href: "/apple-touch-icon.png",
      },
    ],
    [
      "meta",
      {
        name: "apple-mobile-web-app-title",
        content: "MyWebSite",
      },
    ],
    [
      "link",
      {
        rel: "manifest",
        href: "/site.webmanifest",
      },
    ],
    [
      "link",
      {
        rel: "stylesheet",
        href: "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css",
      },
    ],
    [
      "link",
      {
        rel: "stylesheet",
        href: "https://cdn.jsdelivr.net/npm/markdown-it-texmath/css/texmath.min.css",
      },
    ],
    [
      "script",
      {
        src: "https://umami.fairdataihub.org/mushroom",
        crossorigin: "anonymous",
        async: true,
        defer: true,
        "data-website-id": "ce4f55fc-4f8b-41a2-b519-704867ce8ac2",
      },
    ],
  ],
  themeConfig: {
    search: {
      provider: "local",
    },
    editLink: {
      pattern: "https://github.com/data-S-index/docs/tree/main/docs/:path",
    },
    lastUpdated: true,
    nav: [
      { text: "Home", link: "/" },
      { text: "About", link: "/about" },
      { text: "For Researchers", link: "/using-scholar-data/for-researchers" },
      {
        text: "Browse and Explore",
        link: "/using-scholar-data/browse-explore",
      },
      {
        text: "Concepts",
        link: "/s-index-guide/concepts",
      },
      {
        text: "Data Collection",
        link: "/data-collection/datasets",
        activeMatch: "/data-collection/",
      },
    ],

    sidebar: [
      { text: "About", link: "/about", items: [] },
      {
        text: "Using Scholar Data",
        items: [
          {
            text: "For Researchers",
            link: "/using-scholar-data/for-researchers",
          },
          {
            text: "For Data Repositories",
            link: "/using-scholar-data/for-repositories",
          },
          {
            text: "Browse and Explore",
            link: "/using-scholar-data/browse-explore",
          },
          {
            text: "Search Feature",
            link: "/using-scholar-data/search-feature",
          },
        ],
      },
      {
        text: "S-index Guide",
        items: [
          {
            text: "Concepts",
            link: "/s-index-guide/concepts",
          },
          {
            text: "Validation",
            link: "/s-index-guide/validation",
          },
          {
            text: "Design Rationale",
            link: "/s-index-guide/design",
          },
          {
            text: "Understanding Your S-index",
            link: "/s-index-guide/understanding",
          },
          {
            text: "Improving",
            link: "/s-index-guide/improving",
          },
        ],
      },
      {
        text: "Data Collection",
        items: [
          { text: "Overview", link: "/data-collection/overview" },
          { text: "Datasets", link: "/data-collection/datasets" },
          { text: "FAIR Scores", link: "/data-collection/fair-scores" },
          { text: "Citations", link: "/data-collection/citations" },
          { text: "Mentions", link: "/data-collection/mentions" },
          { text: "Research Fields", link: "/data-collection/research-fields" },
          {
            text: "Auto-Generated Profiles",
            link: "/data-collection/auto-profiles",
          },
        ],
      },
      { text: "Platform Development", link: "/development", items: [] },
    ],
    socialLinks: [{ icon: "github", link: "https://github.com/data-S-index" }],
    footer: {
      message:
        'Documentation written with assistance from <a href="https://claude.ai">Claude</a> by Anthropic.',
    },
  },
});
