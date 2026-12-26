import { defineConfig } from 'rolldown'
import { dts } from 'rolldown-plugin-dts'

export default defineConfig({
  input: './src/index.ts',
  plugins: [
    // With SLOW=1 the JavaScript import resolves late, so the dts resolver loads noisy.ts first.
    {
      name: 'slow-import',
      resolveId: {
        order: 'pre',
        async handler(source, importer) {
          if (process.env.SLOW === '1' && source === './noisy.ts' && importer?.endsWith('index.ts'))
            await new Promise((resolve) => setTimeout(resolve, 500))
          return null
        },
      },
    },
    dts({ generator: 'oxc' }),
  ],
})
