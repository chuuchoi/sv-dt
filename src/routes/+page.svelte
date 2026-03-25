<script lang="ts">
  import { onMount } from 'svelte';
  import * as PIXI from 'pixi.js';

  let canvasContainer: HTMLDivElement;
  let app: PIXI.Application;
  let graphics: PIXI.Graphics;
  let isDrawing = false;

  onMount(async () => {
    app = new PIXI.Application();
    await app.init({ 
      width: 800, 
      height: 600, 
      backgroundColor: 0xffffff,
      antialias: true 
    });
    
    canvasContainer.appendChild(app.canvas);

    graphics = new PIXI.Graphics();
    app.stage.addChild(graphics);

    app.stage.eventMode = 'static';
    app.stage.hitArea = app.screen;

    // Pixi 내부 이벤트는 기존 방식 유지 (DOM 이벤트가 아니므로)
    app.stage.on('pointerdown', onDragStart);
    app.stage.on('pointermove', onDragMove);
    app.stage.on('pointerup', onDragEnd);
    app.stage.on('pointerupoutside', onDragEnd);
  });

  function onDragStart(e: PIXI.FederatedPointerEvent): void {
    isDrawing = true;
    graphics.moveTo(e.global.x, e.global.y);
  }

  function onDragMove(e: PIXI.FederatedPointerEvent): void {
    if (!isDrawing) return;
    graphics.lineTo(e.global.x, e.global.y);
    graphics.stroke({ width: 4, color: 0x000000 });
  }

  function onDragEnd(): void {
    isDrawing = false;
  }

  function clearCanvas(): void {
    graphics.clear();
  }
</script>

<main>
  <h1>Svelte 5 + Pixi.js Drawing Tool</h1>
  
  <div bind:this={canvasContainer} class="canvas-wrapper"></div>
  
  <!-- Svelte 5 방식: on:click 대신 onclick 사용 -->
  <button onclick={clearCanvas}>모두 지우기</button>
</main>

<style>
  /* 스타일은 동일 */
  .canvas-wrapper {
    border: 2px solid #ccc;
    display: inline-block;
    cursor: crosshair;
  }
  main {
    text-align: center;
    padding: 20px;
  }
  button {
    display: block;
    margin: 10px auto;
    padding: 10px 20px;
  }
</style>