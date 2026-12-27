<script lang="ts">
  import {
    getBorderVariables,
    getCorrectValue,
    getSizeVariables,
  } from "isometric-core";
  import { getOptionals } from "../../internal/get-optionals.ts";
  import { toStyle } from "../../internal/to-style.ts";
  import type {
    ElementTag,
    PolymorphicProps,
  } from "../../types/polymorphic.types.ts";
  import type { IsometricCubeBaseProps } from "../types/isometric-cube.types.ts";

  let {
    as = "div",
    ref = $bindable(null),
    class: className,
    style,
    children,
    size,
    depth,
    border,
    position,
    shadow,
    shadowAnimation,
    rotation,
    ...rest
  }: PolymorphicProps<ElementTag, IsometricCubeBaseProps> = $props();

  const optionals = $derived(
    getOptionals({ position, shadow, shadowAnimation, rotation }),
  );

  const styles = $derived(
    toStyle(
      {
        ...getSizeVariables(size, "cube"),
        ...getBorderVariables(border, "-cube"),
        ...optionals.variables,
        "--isometric-cube-depth": getCorrectValue(depth),
      },
      style,
    ),
  );
</script>

<svelte:element
  this={as}
  bind:this={ref}
  {...rest}
  class={["isometric-cube", optionals.classes, className]}
  style={styles}
>
  {@render children?.()}
</svelte:element>
