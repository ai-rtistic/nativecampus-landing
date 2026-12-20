import {build} from 'esbuild'
await build({entryPoints:['sample-src/web/board.ts'],bundle:true,format:'iife',target:'es2022',minify:true,define:{'import.meta.env.VITE_ORIGIN':'""'},loader:{'.svg':'text'},outfile:'public/sample.js'})
