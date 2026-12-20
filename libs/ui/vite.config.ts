import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

export default defineConfig({
    plugins: [
        vue(),
        dts({
            processor: 'vue',
            insertTypesEntry: true
        })
    ],
    build: {
        lib: {
            entry: 'src/index.ts',
            formats: ['es'],
            fileName: 'index',
            cssFileName: 'style'
        },
        rolldownOptions: {
            external: ['vue']
        }
    }
})