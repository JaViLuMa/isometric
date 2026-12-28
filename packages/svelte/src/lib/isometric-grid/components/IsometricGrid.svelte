<script lang="ts">
  import { getCorrectValue } from "isometric-core";
  import { getOptionals } from "../../internal/get-optionals.ts";
  import { toStyle } from "../../internal/to-style.ts";
  import type {
    ElementTag,
    PolymorphicProps,
  } from "../../types/polymorphic.types.ts";
  import type { IsometricGridBaseProps } from "../types/isometric-grid.types.ts";

  let {
    as = "div",
    ref = $bindable(null),
    class: className,
    style,
    children,
    size,
    sizeMultiplier,
    lineweight = "1px",
    color = "#000",
    position,
    shadow,
    shadowAnimation,
    rotation,
    ...rest
  }: PolymorphicProps<ElementTag, IsometricGridBaseProps> = $props();

  const optionals = $derived(
    getOptionals({ position, shadow, shadowAnimation, rotation }),
  );

  const styles = $derived(
    toStyle(
      {
        ...optionals.variables,
        "--isometric-grid-size": getCorrectValue(size),
        "--isometric-grid-lineweight": getCorrectValue(lineweight, "%"),
        "--isometric-grid-color": color,
        "--isometric-grid-width": String(sizeMultiplier?.width ?? 1),
        "--isometric-grid-height": String(sizeMultiplier?.height ?? 1),
      },
      style,
    ),
  );
</script>

<svelte:element
  this={as}
  bind:this={ref}
  {...rest}
  class={["isometric-grid", optionals.classes, className]}
  style={styles}
>
  {@render children?.()}
</svelte:element>
