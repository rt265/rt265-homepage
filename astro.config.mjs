import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://watermelonabc.top',
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'JetBrains Mono Variable',
      cssVariable: '--font-jetbrains-mono',
      fallbacks: [
        'Cascadia Mono',
        'Noto Sans SC',
        'PingFang SC',
        'Hiragino Sans GB',
        'Microsoft YaHei',
        'monospace',
      ],
      options: {
        variants: [
          {
            src: [
              '@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2',
            ],
            weight: '100 800',
            style: 'normal',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Symbols Nerd Font',
      cssVariable: '--font-symbols-nerd',
      fallbacks: [],
      optimizedFallbacks: false,
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/SymbolsNerdFont-Regular.woff2'],
            weight: 400,
            style: 'normal',
          },
        ],
      },
    },
  ],
});
