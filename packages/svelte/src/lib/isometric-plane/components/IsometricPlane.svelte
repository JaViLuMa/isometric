<script lang="ts">
  import {
    getBorderVariables,
    getEdgeVariables,
    getSizeVariables,
    PLANE_ORIENTATION_CLASSES,
    PLANE_SHAPE_CLASSES,
  } from "isometric-core";
  import { getOptionals } from "../../internal/get-optionals.ts";
  import { toStyle } from "../../internal/to-style.ts";
  import type {
    ElementTag,
    PolymorphicProps,
  } from "../../types/polymorphic.types.ts";
  import type { IsometricPlaneBaseProps } from "../types/isometric-plane.types.ts";

  let {
    as = "div",
    ref = $bindable(null),
    class: className,
    style,
    children,
    size,
    color = "#000",
    orientation = "floor",
    shape = "rect",
    border,
    edge,
    position,
    shadow,
    shadowAnimation,
    rotation,
    ...rest
  }: PolymorphicProps<ElementTag, IsometricPlaneBaseProps> = $props();

  const optionals = $derived(
    getOptionals({ position, shadow, shadowAnimation, rotation }),
  );

  const styles = $derived(
    toStyle(
      {
        ...getSizeVariables(size, "plane"),
        ...getBorderVariables(border),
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
    "isometric-plane",
    border && "isometric-border",
    edge && "isometric-edge",
    optionals.classes,
    PLANE_ORIENTATION_CLASSES[orientation],
    PLANE_SHAPE_CLASSES[shape],
    className,
  ]}
  style={styles}
>
  {@render children?.()}
</svelte:element>
