<script lang="ts">
  import {
    getBorderVariables,
    getEdgeVariables,
    getPolygonVariables,
    PLANE_ORIENTATION_CLASSES,
  } from "isometric-core";
  import { getOptionals } from "../../internal/get-optionals.ts";
  import { toStyle } from "../../internal/to-style.ts";
  import type {
    ElementTag,
    PolymorphicProps,
  } from "../../types/polymorphic.types.ts";
  import type { IsometricPolygonBaseProps } from "../types/isometric-polygon.types.ts";

  let {
    as = "div",
    ref = $bindable(null),
    class: className,
    style,
    children,
    sides,
    size,
    color = "#000",
    orientation = "floor",
    border,
    edge,
    position,
    shadow,
    shadowAnimation,
    rotation,
    ...rest
  }: PolymorphicProps<ElementTag, IsometricPolygonBaseProps> = $props();

  const optionals = $derived(
    getOptionals({ position, shadow, shadowAnimation, rotation }),
  );

  const styles = $derived(
    toStyle(
      {
        ...getPolygonVariables({ sides, size }),
        ...getBorderVariables(border, "-polygon"),
        ...getEdgeVariables(edge),
        ...optionals.variables,
        "--isometric-plane-color": color,
      },
      style,
    ),
  );
</script>

<svelte:element
  this={as}
  bind:this={ref}
  {...rest}
  class={[
    "isometric-plane isometric-polygon",
    edge && "isometric-edge",
    optionals.classes,
    PLANE_ORIENTATION_CLASSES[orientation],
    className,
  ]}
  style={styles}
>
  <div class="isometric-polygon-face">
    {#each { length: border ? sides : 0 }, index}
      <div
        class="isometric-polygon-line"
        style:--isometric-polygon-side={index + 1}
      ></div>
    {/each}
  </div>
  {@render children?.()}
</svelte:element>
