<script lang="ts">
  import "isometric-core/isometric.css";
  import { Isometric } from "../lib/isometric/index.ts";
  import { IsometricCube } from "../lib/isometric-cube/index.ts";
</script>

<Isometric style="position: relative; height: 24rem">
  <IsometricCube
    border={{ size: 1, color: "red" }}
    depth={5}
    position={{ top: -2.5, left: -2.5 }}
    size={5}
  >
    <IsometricCube.Side as="button" side="top" style="background: #f4b860">
      top
    </IsometricCube.Side>
    <IsometricCube.Side side="front-left" style="background: #c9893a">
      left
    </IsometricCube.Side>
    <IsometricCube.Side side="front-right" style="background: #a8702b">
      right
    </IsometricCube.Side>
  </IsometricCube>
</Isometric>
