<script lang="ts">
  import { getBorderVariables, RAMP_SIDE_CLASSES } from "isometric-core";
  import { toStyle } from "../../internal/to-style.ts";
  import type {
    ElementTag,
    PolymorphicProps,
  } from "../../types/polymorphic.types.ts";
  import type { IsometricRampSideBaseProps } from "../types/isometric-ramp.types.ts";

  let {
    as = "div",
    ref = $bindable(null),
    class: className,
    style,
    children,
    side,
    border,
    ...rest
  }: PolymorphicProps<ElementTag, IsometricRampSideBaseProps> = $props();

  const styles = $derived(
    toStyle({ ...getBorderVariables(border, "-ramp") }, style),
  );
</script>

<svelte:element
  this={as}
  bind:this={ref}
  {...rest}
  class={[RAMP_SIDE_CLASSES[side], className]}
  style={styles}
>
  {@render children?.()}
</svelte:element>
