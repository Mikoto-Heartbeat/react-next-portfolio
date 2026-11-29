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
  }
  const WAVES: (options: VantaWavesOptions) => VantaEffect;
  export default WAVES;
}
