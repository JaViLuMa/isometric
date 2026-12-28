<script lang="ts">
  import { getBorderVariables, PYRAMID_SIDE_CLASSES } from "isometric-core";
  import { toStyle } from "../../internal/to-style.ts";
  import type {
    ElementTag,
    PolymorphicProps,
  } from "../../types/polymorphic.types.ts";
  import type { IsometricPyramidSideBaseProps } from "../types/isometric-pyramid.types.ts";

  let {
    as = "div",
    ref = $bindable(null),
    class: className,
    style,
    children,
    side,
    border,
    ...rest
  }: PolymorphicProps<ElementTag, IsometricPyramidSideBaseProps> = $props();

  const styles = $derived(
    toStyle({ ...getBorderVariables(border, "-pyramid") }, style),
  );
</script>

<svelte:element
  this={as}
  bind:this={ref}
  {...rest}
  class={[PYRAMID_SIDE_CLASSES[side], className]}
  style={styles}
>
  {@render children?.()}
</svelte:element>
