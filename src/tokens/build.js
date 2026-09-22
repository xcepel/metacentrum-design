// Style Dictionary config: tokens.json -> ./generated/*
// Run with `npm run build:tokens`.
import StyleDictionary from 'style-dictionary';

const sd = new StyleDictionary({
  source: ['src/tokens/tokens.json'],
  platforms: {
    // TODO: variables.css, mantine-theme.ts, tailwind-theme.css
  },
});

await sd.buildAllPlatforms();
