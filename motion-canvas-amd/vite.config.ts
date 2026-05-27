import {defineConfig} from 'vite';
import motionCanvasImport from '@motion-canvas/vite-plugin';

// The plugin ships as CJS (`exports.default = fn`); depending on interop the
// default import can arrive wrapped as `{default: fn}`. Unwrap defensively.
const motionCanvas: typeof motionCanvasImport =
  (motionCanvasImport as any).default ?? motionCanvasImport;

export default defineConfig({
  plugins: [motionCanvas()],
});
