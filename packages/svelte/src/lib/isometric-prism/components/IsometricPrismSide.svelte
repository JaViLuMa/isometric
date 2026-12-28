<script lang="ts">
  import { getBorderVariables, PRISM_SIDE_CLASSES } from "isometric-core";
  import { toStyle } from "../../internal/to-style.ts";
  import type {
    ElementTag,
    PolymorphicProps,
  } from "../../types/polymorphic.types.ts";
  import { getPrismSides } from "../context/isometric-prism.context.ts";
  import type { IsometricPrismSideBaseProps } from "../types/isometric-prism.types.ts";

  let {
    as = "div",
    ref = $bindable(null),
    class: className,
    style,
    children,
    side,
    border,
    ...rest
  }: PolymorphicProps<ElementTag, IsometricPrismSideBaseProps> = $props();

  const getSides = getPrismSides();

  const kind = $derived(typeof side === "number" ? "wall" : side);

  const styles = $derived(
    toStyle(
      {
        ...(kind === "wall" && { "--isometric-prism-side": String(side) }),
        ...getBorderVariables(border, "-prism"),
      },
      style,
    ),
  );
</script>

<svelte:element
  this={as}
  bind:this={ref}
  {...rest}
  class={[PRISM_SIDE_CLASSES[kind], className]}
  style={styles}
>
  {@render children?.()}
  {#each { length: kind === "wall" ? 0 : getSides() }, index}
    <div
      class="isometric-prism-line"
      style:--isometric-prism-side={index + 1}
    ></div>
  {/each}
</svelte:element>
