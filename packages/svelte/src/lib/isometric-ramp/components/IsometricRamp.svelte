<script lang="ts">
  import {
    getBorderVariables,
    getCorrectValue,
    getSizeVariables,
    RAMP_DIRECTION_CLASSES,
  } from "isometric-core";
  import { getOptionals } from "../../internal/get-optionals.ts";
  import { toStyle } from "../../internal/to-style.ts";
  import type {
    ElementTag,
    PolymorphicProps,
  } from "../../types/polymorphic.types.ts";
  import type { IsometricRampBaseProps } from "../types/isometric-ramp.types.ts";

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
  }: PolymorphicProps<ElementTag, IsometricRampBaseProps> = $props();

  const optionals = $derived(
    getOptionals({ position, shadow, shadowAnimation, rotation }),
  );

  const styles = $derived(
    toStyle(
      {
        ...getSizeVariables(size, "ramp"),
        ...getBorderVariables(border, "-ramp"),
        ...optionals.variables,
        "--isometric-ramp-depth": getCorrectValue(depth),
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
    "isometric-ramp",
    RAMP_DIRECTION_CLASSES[direction],
    optionals.classes,
    className,
  ]}
  style={styles}
>
  {@render children?.()}
</svelte:element>
