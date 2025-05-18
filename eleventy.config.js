import { EleventyServerlessBundlerPlugin } from "@11ty/eleventy";
import postcss from "postcss";
import tailwindcss from "tailwindcss";
import autoprefixer from "autoprefixer";
import cssnano from "cssnano";
import { readFile as fsReadFilePromises, mkdirSync, writeFileSync } from "node:fs"; // Use the promise version

export default async function (eleventyConfig) { // Made async to allow await at top level if needed by plugins
  eleventyConfig.addPassthroughCopy("src/img");
  eleventyConfig.addPassthroughCopy({ "src/static": "/" });

  // The addNunjucksAsyncShortcode for postcss might not be strictly necessary
  // if the eleventy.before hook handles all CSS processing.
  // Keeping it for now, but it could be a point of simplification later.
  eleventyConfig.addNunjucksAsyncShortcode("postcss", async (css) => {
    const result = await postcss([
      tailwindcss,
      autoprefixer,
      cssnano({ preset: "default" }),
    ]).process(css, { from: "src/input.css", to: null }); // 'from' should ideally be the actual file path if possible
    return result.css;
  });

  eleventyConfig.addWatchTarget("./src/input.css");
  eleventyConfig.addWatchTarget("./tailwind.config.js");

  eleventyConfig.on("eleventy.before", async () => {
    try {
      const css = await fsReadFilePromises("./src/input.css", "utf-8"); // Correctly await the promise
      const result = await postcss([
        tailwindcss,
        autoprefixer,
        cssnano({ preset: "default" }),
      ])
      .process(css, {
        from: "./src/input.css",
        to: "./_site/css/style.css",
      });
      
      mkdirSync("./_site/css", { recursive: true });
      writeFileSync("./_site/css/style.css", result.css);
    } catch (e) {
      console.error("Error processing CSS in eleventy.before:", e);
    }
  });

  eleventyConfig.addShortcode("currentYear", function() {
    return new Date().getFullYear().toString();
  });

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
    markdownTemplateEngine: "liquid",
    htmlTemplateEngine: "liquid",
    dataTemplateEngine: "liquid",
  };
}
