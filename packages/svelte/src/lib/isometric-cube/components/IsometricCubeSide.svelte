<script lang="ts">
  import { CUBE_SIDE_CLASSES } from "isometric-core";
  import type {
    ElementTag,
    PolymorphicProps,
  } from "../../types/polymorphic.types.ts";
  import type { IsometricCubeSideBaseProps } from "../types/isometric-cube.types.ts";

  let {
    as = "div",
    ref = $bindable(null),
    class: className,
    children,
    side,
    ...rest
  }: PolymorphicProps<ElementTag, IsometricCubeSideBaseProps> = $props();
</script>

{#if children}
  <svelte:element
    this={as}
    bind:this={ref}
    {...rest}
    class={[CUBE_SIDE_CLASSES[side], className]}
  >
    {@render children()}
  </svelte:element>
{/if}
