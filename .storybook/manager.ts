import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";

addons.setConfig({
  theme: create({
    base: "light",
    brandTitle: "La Carmanyola UI",
    brandUrl: "https://github.com/MarcJuvanteny/LA_CARMANYOLA",
    colorPrimary: "#77160e",
    colorSecondary: "#77160e",
    appBg: "#f7f2e9",
    appContentBg: "#ffffff",
    appBorderColor: "rgba(56, 56, 58, 0.15)",
    textColor: "#38383a",
    barSelectedColor: "#77160e",
  }),
});
