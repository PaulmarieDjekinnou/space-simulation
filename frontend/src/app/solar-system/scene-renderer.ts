import {
  Color,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PointLight,
  Scene,
  SphereGeometry,
  WebGLRenderer,
} from 'three';

// Plain TypeScript: no Angular import, so it can be reasoned about (and reused) on its own.
// Placeholder scale (Sun radius 1, camera a few units away): the real scale comes with ADR-004.
const SUN_RADIUS = 1;
const CAMERA_DISTANCE = 6;

export class SceneRenderer {
  private readonly renderer: WebGLRenderer;
  private readonly scene = new Scene();
  private readonly camera = new PerspectiveCamera(45, 1, 0.1, 1000);
  private readonly sunGeometry = new SphereGeometry(SUN_RADIUS, 64, 32);
  private readonly sunMaterial = new MeshBasicMaterial({ color: 0xfff2c4 });

  constructor(canvas: HTMLCanvasElement) {
    // The renderer draws into the canvas Angular rendered; it does not create its own.
    this.renderer = new WebGLRenderer({ canvas, antialias: true });

    this.scene.background = new Color(0x000000);
    this.camera.position.set(0, 0, CAMERA_DISTANCE);

    // MeshBasicMaterial ignores lights: the Sun is the light source, so it is drawn at full colour.
    this.scene.add(new Mesh(this.sunGeometry, this.sunMaterial));

    // The light the Sun emits, for future planets. decay: 0 = no falloff with distance
    // (the default physical decay would leave far objects black at these unit scales).
    this.scene.add(new PointLight(0xffffff, 3, 0, 0));
  }

  /** Starts the render loop. Three.js drives it with requestAnimationFrame; Angular is not involved. */
  start(): void {
    this.renderer.setAnimationLoop(() => this.renderer.render(this.scene, this.camera));
  }

  /** Keeps the aspect ratio right: the camera and the drawing buffer must match the displayed size. */
  resize(width: number, height: number): void {
    if (width === 0 || height === 0) {
      return;
    }
    // Read here, not once at startup, so browser zoom (which changes the ratio) is picked up.
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    // false: do not touch the canvas CSS size, the stylesheet (100% x 100%) owns it.
    this.renderer.setSize(width, height, false);
    // setSize clears the canvas, and a ResizeObserver runs after the frame was drawn,
    // so draw again now, before paint, or the browser shows an empty canvas (a flash).
    this.renderer.render(this.scene, this.camera);
  }

  /** Stops the loop and frees GPU memory. Three.js does not garbage-collect GPU resources. */
  dispose(): void {
    this.renderer.setAnimationLoop(null);
    this.sunGeometry.dispose();
    this.sunMaterial.dispose();
    this.renderer.dispose();
    // dispose() does not release the WebGL context (the GC does, later) and browsers cap live
    // contexts at ~16, so release it explicitly.
    this.renderer.forceContextLoss();
  }
}
