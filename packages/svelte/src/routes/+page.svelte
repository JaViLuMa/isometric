<script lang="ts">
  import "isometric-core/isometric.css";
  import { Isometric } from "../lib/isometric/index.ts";
  import { IsometricBall } from "../lib/isometric-ball/index.ts";
  import { getCellPosition } from "../lib/isometric-cell/index.ts";
  import { IsometricCube } from "../lib/isometric-cube/index.ts";
  import { IsometricCylinder } from "../lib/isometric-cylinder/index.ts";
  import { IsometricGrid } from "../lib/isometric-grid/index.ts";
  import { IsometricPlane } from "../lib/isometric-plane/index.ts";
  import { IsometricPolygon } from "../lib/isometric-polygon/index.ts";
  import { IsometricPrism } from "../lib/isometric-prism/index.ts";
  import { IsometricPyramid } from "../lib/isometric-pyramid/index.ts";
  import { IsometricRamp } from "../lib/isometric-ramp/index.ts";
  import { IsometricRoof } from "../lib/isometric-roof/index.ts";

  const TILE = 4;
</script>

<Isometric style="position: relative; height: 40rem">
  <IsometricGrid
    color="#999"
    position={{ top: -12, left: -12 }}
    size={TILE}
    sizeMultiplier={{ width: 6, height: 6 }}
  >
    <IsometricCylinder
      color="#d53f8c"
      depth={3}
      position={getCellPosition({ x: 0, y: 4 }, TILE)}
      size={TILE}
    />
    <IsometricPyramid
      border={{ size: 1, color: "#975a16" }}
      depth={TILE}
      position={getCellPosition({ x: 1, y: 3 }, TILE)}
      size={TILE}
    >
      <IsometricPyramid.Side side="front-left" style="background: #f6e05e" />
      <IsometricPyramid.Side side="front-right" style="background: #d69e2e" />
    </IsometricPyramid>
    <IsometricCube
      border={{ size: 1, color: "red" }}
      depth={TILE}
      position={getCellPosition({ x: 2, y: 2 }, TILE)}
      size={TILE}
    >
      <IsometricCube.Side side="top" style="background: #f4b860">
        top
      </IsometricCube.Side>
      <IsometricCube.Side side="front-left" style="background: #c9893a">
        left
      </IsometricCube.Side>
      <IsometricCube.Side side="front-right" style="background: #a8702b">
        right
      </IsometricCube.Side>
    </IsometricCube>
    <IsometricPrism
      border={{ size: 1, color: "#234e52" }}
      depth={3}
      position={getCellPosition({ x: 3, y: 1 }, TILE)}
      sides={6}
      size={TILE}
      topSize={3}
    >
      {#each { length: 6 }, index}
        <IsometricPrism.Side side={index + 1} style="background: #38b2ac" />
      {/each}
      <IsometricPrism.Side side="top" style="background: #81e6d9" />
    </IsometricPrism>
    <IsometricBall
      color="#805ad5"
      position={getCellPosition({ x: 4, y: 0 }, TILE)}
      shadow={{ distance: 1, spacingX: 0, spacingY: 0 }}
      size={TILE}
    />
    <IsometricPlane
      border={{ size: 2, color: "#2b6cb0" }}
      color="#90cdf4"
      edge={{ depth: 10, color: "#2b6cb0" }}
      position={getCellPosition({ x: 2, y: 5 }, TILE)}
      size={TILE}
    >
      plane
    </IsometricPlane>
    <IsometricRamp
      border={{ size: 1, color: "#742a2a" }}
      depth={2}
      position={getCellPosition({ x: 3, y: 4 }, TILE)}
      size={TILE}
    >
      <IsometricRamp.Side side="front-left" style="background: #fc8181" />
      <IsometricRamp.Side side="front-right" style="background: #c53030" />
    </IsometricRamp>
    <IsometricRoof
      border={{ size: 1, color: "#2d3748" }}
      depth={2}
      position={getCellPosition({ x: 4, y: 3 }, TILE)}
      size={TILE}
    >
      <IsometricRoof.Side side="front-left" style="background: #a0aec0" />
      <IsometricRoof.Side side="front-right" style="background: #718096" />
    </IsometricRoof>
    <IsometricPolygon
      border={{ size: 2, color: "#276749" }}
      color="#9ae6b4"
      position={getCellPosition({ x: 5, y: 2 }, TILE)}
      sides={6}
      size={TILE}
    />
  </IsometricGrid>
</Isometric>
