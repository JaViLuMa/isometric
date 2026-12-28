<script lang="ts">
  import {
    getBorderVariables,
    getCorrectValue,
    getSizeVariables,
    ROOF_DIRECTION_CLASSES,
  } from "isometric-core";
  import { getOptionals } from "../../internal/get-optionals.ts";
  import { toStyle } from "../../internal/to-style.ts";
  import type {
    ElementTag,
    PolymorphicProps,
  } from "../../types/polymorphic.types.ts";
  import type { IsometricRoofBaseProps } from "../types/isometric-roof.types.ts";

  let {
    as = "div",
    ref = $bindable(null),
    class: className,
    style,
    children,
    size,
    depth,
    direction = "front-left",
    border,
    position,
    shadow,
    shadowAnimation,
    rotation,
    ...rest
  }: PolymorphicProps<ElementTag, IsometricRoofBaseProps> = $props();

  const optionals = $derived(
    getOptionals({ position, shadow, shadowAnimation, rotation }),
  );

  const styles = $derived(
    toStyle(
      {
        ...getSizeVariables(size, "roof"),
        ...getBorderVariables(border, "-roof"),
        ...optionals.variables,
        "--isometric-roof-depth": getCorrectValue(depth),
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
    "isometric-roof",
    ROOF_DIRECTION_CLASSES[direction],
    optionals.classes,
    className,
  ]}
  style={styles}
>
  {@render children?.()}
</svelte:element>
