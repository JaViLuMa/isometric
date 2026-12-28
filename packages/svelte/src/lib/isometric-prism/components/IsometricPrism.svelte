<script lang="ts">
  import { getBorderVariables, getPrismVariables } from "isometric-core";
  import { getOptionals } from "../../internal/get-optionals.ts";
  import { toStyle } from "../../internal/to-style.ts";
  import type {
    ElementTag,
    PolymorphicProps,
  } from "../../types/polymorphic.types.ts";
  import { setPrismSides } from "../context/isometric-prism.context.ts";
  import type { IsometricPrismBaseProps } from "../types/isometric-prism.types.ts";

  let {
    as = "div",
    ref = $bindable(null),
    class: className,
    style,
    children,
    sides,
    size,
    topSize,
    depth,
    border,
    position,
    shadow,
    shadowAnimation,
    rotation,
    ...rest
  }: PolymorphicProps<ElementTag, IsometricPrismBaseProps> = $props();

  setPrismSides(() => sides);

  const optionals = $derived(
    getOptionals({ position, shadow, shadowAnimation, rotation }),
  );

  const styles = $derived(
    toStyle(
      {
        ...getPrismVariables({ sides, size, topSize, depth }),
        ...getBorderVariables(border, "-prism"),
        ...optionals.variables,
      },
      style,
    ),
  );
</script>

<svelte:element
  this={as}
  bind:this={ref}
  {...rest}
  class={[
    "isometric-prism",
    topSize !== undefined && "isometric-prism-tapered",
    optionals.classes,
    className,
  ]}
  style={styles}
>
  {@render children?.()}
</svelte:element>
