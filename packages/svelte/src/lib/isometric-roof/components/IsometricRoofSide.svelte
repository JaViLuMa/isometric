<script lang="ts">
  import { getBorderVariables, ROOF_SIDE_CLASSES } from "isometric-core";
  import { toStyle } from "../../internal/to-style.ts";
  import type {
    ElementTag,
    PolymorphicProps,
  } from "../../types/polymorphic.types.ts";
  import type { IsometricRoofSideBaseProps } from "../types/isometric-roof.types.ts";

  let {
    as = "div",
    ref = $bindable(null),
    class: className,
    style,
    children,
    side,
    border,
    ...rest
  }: PolymorphicProps<ElementTag, IsometricRoofSideBaseProps> = $props();

  const styles = $derived(
    toStyle({ ...getBorderVariables(border, "-roof") }, style),
  );
</script>

<svelte:element
  this={as}
  bind:this={ref}
  {...rest}
  class={[ROOF_SIDE_CLASSES[side], className]}
  style={styles}
>
  {@render children?.()}
</svelte:element>
