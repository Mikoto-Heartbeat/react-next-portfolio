declare module "vanta/dist/vanta.waves.min" {
  export interface VantaWavesOptions {
    el: HTMLElement;
    THREE: unknown;
    mouseControls?: boolean;
    touchControls?: boolean;
    gyroControls?: boolean;
    minHeight?: number;
    minWidth?: number;
    scale?: number;
    scaleMobile?: number;
    color?: number;
    shininess?: number;
    waveHeight?: number;
    waveSpeed?: number;
    zoom?: number;
  }
  export interface VantaEffect {
    destroy: () => void;
    resize: () => void;
    /** 内部: 波のメッシュ */
    plane?: {
      material: { flatShading: boolean; needsUpdate: boolean };
      geometry: {
        index: { array: Uint16Array | Uint32Array; needsUpdate: boolean } | null;
        attributes: {
          position: { array: Float32Array; needsUpdate: boolean };
        };
        computeVertexNormals: () => void;
      };
    };
    /** 内部: 経過フレーム数 */
    t?: number;
    /** 内部: 毎フレーム呼ばれる更新関数 */
    onUpdate?: () => void;
  }
  const WAVES: (options: VantaWavesOptions) => VantaEffect;
  export default WAVES;
}
