import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { ArgTypes, Description, Primary, Stories, Subtitle, Title } from "@storybook/addon-docs/blocks";
import { definePreview } from "@storybook/nextjs-vite";
import { Archivo } from "next/font/google";
import localFont from "next/font/local";
// The app's global styles: Tailwind, design tokens (src/styles/tokens.css) and base typography.
import "../src/app/globals.css";
// Docs pages: wider, denser, with the brand's titles.
import "./docs.css";

// Same fonts as src/app/layout.tsx. In the app these variables sit on <html>; here too.
const redgato = localFont({ src: "../src/app/fonts/Redgato-Regular.woff2", weight: "400", style: "normal", variable: "--font-redgato", display: "swap" });
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo" });
document.documentElement.classList.add(redgato.variable, archivo.variable);
document.documentElement.lang = "ca";

export default definePreview({
  addons: [addonDocs(), addonA11y()],
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    controls: { expanded: true, sort: "requiredFirst" },
    // One page per component: the Overview story (every variant and state together), then the props table,
    // then only the stories that need a frame of their own (a modal, a live validation).
    docs: {
      canvas: { layout: "fullscreen" },
      page: () => (
        <>
          <Title />
          <Subtitle />
          <Description />
          <Primary />
          <ArgTypes />
          <Stories includePrimary={false} title="More" />
        </>
      ),
    },
    // Fail on accessibility violations (shown in the Accessibility panel and in test runs).
    a11y: { test: "error" },
  },
  // Every story sits inside the panel, as in the app: `.panell` type scale on the paper background.
  decorators: [
    (Story) => (
      <div className="panell bg-paper p-3 text-tinta">
        <Story />
      </div>
    ),
  ],
});
