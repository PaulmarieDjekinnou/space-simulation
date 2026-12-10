import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, viewChild } from '@angular/core';
import { SceneRenderer } from './scene-renderer';

@Component({
  selector: 'app-solar-system-view',
  templateUrl: './solar-system-view.html',
  styleUrl: './solar-system-view.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SolarSystemView {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    const destroyRef = inject(DestroyRef);

    // The canvas exists (and WebGL is available) only in the browser, after the first render.
    afterNextRender(() => {
      const sceneRenderer = new SceneRenderer(this.canvas().nativeElement);

      // Observe the host element, not the window: the host fills its parent, which is not necessarily the window.
      // The callback never writes to a signal, so Angular is never notified and never re-renders.
      const observer = new ResizeObserver(([entry]) => {
        sceneRenderer.resize(entry.contentRect.width, entry.contentRect.height);
      });
      observer.observe(this.host.nativeElement);

      // Size once before the first frame: rAF callbacks run before ResizeObserver ones.
      const { clientWidth, clientHeight } = this.host.nativeElement;
      sceneRenderer.resize(clientWidth, clientHeight);
      sceneRenderer.start();

      destroyRef.onDestroy(() => {
        observer.disconnect();
        sceneRenderer.dispose();
      });
    });
  }
}
