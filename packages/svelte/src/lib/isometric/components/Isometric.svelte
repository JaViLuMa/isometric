<script lang="ts">
  import type {
    ElementTag,
    PolymorphicProps,
  } from "../../types/polymorphic.types.ts";
  import type { IsometricBaseProps } from "../types/isometric.types.ts";

  let {
    as = "div",
    ref = $bindable(null),
    class: className,
    isometricClass,
    children,
    ...rest
  }: PolymorphicProps<ElementTag, IsometricBaseProps> = $props();
</script>

<svelte:element
  this={as}
  bind:this={ref}
  {...rest}
  class={["isometric-container", className]}
>
  <div class={["isometric", isometricClass]}>{@render children?.()}</div>
</svelte:element>
