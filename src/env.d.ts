interface ImportMeta {
  readonly env: { readonly DEV: boolean };
}

declare module "*?worker&url" {
  const url: string;
  export default url;
}

declare module "n8ao" {
  import type { Camera, Scene, WebGLRenderTarget } from "three";
  import { Pass } from "three/addons/postprocessing/Pass.js";

  export class N8AOPass extends Pass {
    constructor(scene: Scene, camera: Camera, width: number, height: number);
    configuration: { aoRadius: number; aoSamples: number; intensity: number; gammaCorrection: boolean };
    beautyRenderTarget: WebGLRenderTarget;
  }
}
