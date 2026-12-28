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
  import type { IsometricPyramidBaseProps } from "../types/isometric-pyramid.types.ts";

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
  }: PolymorphicProps<ElementTag, IsometricPyramidBaseProps> = $props();

  const optionals = $derived(
    getOptionals({ position, shadow, shadowAnimation, rotation }),
  );

  const styles = $derived(
    toStyle(
      {
        ...getSizeVariables(size, "pyramid"),
        ...getBorderVariables(border, "-pyramid"),
        ...optionals.variables,
        "--isometric-pyramid-depth": getCorrectValue(depth),
      },
      style,
    ),
  );
</script>

<svelte:element
  this={as}
  bind:this={ref}
  {...rest}
  class={["isometric-pyramid", optionals.classes, className]}
  style={styles}
>
  {@render children?.()}
</svelte:element>
