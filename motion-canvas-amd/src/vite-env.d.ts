/// <reference types="vite/client" />

// Motion Canvas's Vite plugin resolves `?scene` to a scene description at
// build time. tsc doesn't know the virtual module, so declare it here.
// (Scene *bodies* remain fully typed via makeScene2D — only this glue is loose.)
declare module '*?scene' {
  const scene: any;
  export default scene;
}
