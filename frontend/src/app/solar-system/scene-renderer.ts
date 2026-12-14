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
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// Plain TypeScript: no Angular import, so it can be reasoned about (and reused) on its own.
// Placeholder scale (Sun radius 1, camera a few units away): the real scale comes with ADR-004.
const SUN_RADIUS = 1;
const CAMERA_DISTANCE = 6;
// Camera limits, placeholders until ADR-004 sets the real scale.
// minDistance/maxDistance bound the camera-to-target distance, not the distance to the Sun, and
// panning moves the target. So the target is also kept within MAX_PAN of the Sun (maxTargetRadius,
// measured from controls.cursor, the origin by default, and enforced on every update()).
// Invariant: camera >= MIN_DISTANCE from the target, target <= MAX_PAN from the Sun, so the camera
// is >= MIN_DISTANCE - MAX_PAN = 1.5 from the Sun's centre. That keeps the near plane (0.1 along the
// view axis, up to ~0.13 towards the screen corners at fov 45) outside the Sun's radius 1.
// Max: well inside the far plane (1000), or the scene would be clipped away before you reach it.
const MIN_DISTANCE = 2;
const MAX_PAN = 0.5;
const MAX_DISTANCE = 100;

export class SceneRenderer {
  private readonly renderer: WebGLRenderer;
  private readonly scene = new Scene();
  private readonly camera = new PerspectiveCamera(45, 1, 0.1, 1000);
  private readonly controls: OrbitControls;
  private readonly sunGeometry = new SphereGeometry(SUN_RADIUS, 64, 32);
  private readonly sunMaterial = new MeshBasicMaterial({ color: 0xfff2c4 });

  constructor(canvas: HTMLCanvasElement) {
    // The renderer draws into the canvas Angular rendered; it does not create its own.
    this.renderer = new WebGLRenderer({ canvas, antialias: true });

    this.scene.background = new Color(0x000000);
    this.camera.position.set(0, 0, CAMERA_DISTANCE);

    // OrbitControls attaches its pointerdown/wheel listeners to the canvas, so gestures only start on
    // the scene; once a drag starts it listens for pointermove/pointerup on the document (the drag
    // continues if the pointer leaves the canvas), and it adds a keydown listener on the document.
    // These are plain addEventListener calls made outside any Angular template, and the app is
    // zoneless, so nothing marks the view dirty: Angular does not re-render while you drag, which is
    // what we want (the camera is Three.js state, not component state).
    // connect() also sets touch-action: none on the canvas, so touch gestures drive the camera
    // instead of scrolling the page; dispose() restores it and removes all the listeners.
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    // Orbits around the origin (the Sun) by default. Pan stays enabled but is limited to MAX_PAN
    // around the Sun; #12 (planet selection) will move the target.
    this.controls.enableDamping = true;
    this.controls.minDistance = MIN_DISTANCE;
    this.controls.maxDistance = MAX_DISTANCE;
    this.controls.maxTargetRadius = MAX_PAN;

    // MeshBasicMaterial ignores lights: the Sun is the light source, so it is drawn at full colour.
    this.scene.add(new Mesh(this.sunGeometry, this.sunMaterial));

    // The light the Sun emits, for future planets. decay: 0 = no falloff with distance
    // (the default physical decay would leave far objects black at these unit scales).
    this.scene.add(new PointLight(0xffffff, 3, 0, 0));
  }

  /** Starts the render loop. Three.js drives it with requestAnimationFrame; Angular is not involved. */
  start(): void {
    this.renderer.setAnimationLoop(() => {
      // Damping keeps moving the camera after the pointer is released, so update() must run every
      // frame, and before render() so the frame shows the camera's new position, not last frame's.
      this.controls.update();
      this.renderer.render(this.scene, this.camera);
    });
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
    // Removes the controls' DOM listeners and restores touch-action (otherwise they outlive the component).
    this.controls.dispose();
    this.sunGeometry.dispose();
    this.sunMaterial.dispose();
    this.renderer.dispose();
    // dispose() does not release the WebGL context (the GC does, later) and browsers cap live
    // contexts at ~16, so release it explicitly.
    this.renderer.forceContextLoss();
  }
}
