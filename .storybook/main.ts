import { defineMain } from "@storybook/nextjs-vite/node";

export default defineMain({
  framework: "@storybook/nextjs-vite",
  stories: ["../src/components/ui/**/*.mdx", "../src/components/ui/**/*.stories.tsx"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  // Brand textures and images, served as in the app.
  staticDirs: ["../public"],
  // Storybook 11 sorts the sidebar here (it used to be preview `options.storySort`).
  storySorts: [{ order: ["Foundations", ["Introduction", "At a glance", "Design tokens"], "Components"] }],
  core: { disableTelemetry: true },
  // Hide the built-in "Get started" checklist (it is Storybook's own onboarding, not part of this library).
  features: { sidebarOnboardingChecklist: false },
});
