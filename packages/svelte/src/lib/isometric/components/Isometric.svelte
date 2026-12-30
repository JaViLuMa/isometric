<script lang="ts">
  import { getCameraVariables } from "isometric-core";
  import { toStyle } from "../../internal/to-style.ts";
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
    style,
    children,
    camera,
    ...rest
  }: PolymorphicProps<ElementTag, IsometricBaseProps> = $props();

  const styles = $derived(
    toStyle({ ...getCameraVariables(camera) }, style) || undefined,
  );
</script>

<svelte:element
  this={as}
  bind:this={ref}
  {...rest}
  class={["isometric-container", className]}
  style={styles}
>
  <div class={["isometric", isometricClass]}>{@render children?.()}</div>
</svelte:element>
