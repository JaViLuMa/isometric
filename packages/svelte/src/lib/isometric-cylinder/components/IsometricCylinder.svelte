<script lang="ts">
  import { getCorrectValue } from "isometric-core";
  import { getOptionals } from "../../internal/get-optionals.ts";
  import { toStyle } from "../../internal/to-style.ts";
  import type {
    ElementTag,
    PolymorphicProps,
  } from "../../types/polymorphic.types.ts";
  import type { IsometricCylinderBaseProps } from "../types/isometric-cylinder.types.ts";

  let {
    as = "div",
    ref = $bindable(null),
    class: className,
    style,
    children,
    size,
    depth,
    color = "#000",
    position,
    shadow,
    shadowAnimation,
    ...rest
  }: PolymorphicProps<ElementTag, IsometricCylinderBaseProps> = $props();

  const optionals = $derived(
    getOptionals({ position, shadow, shadowAnimation }),
  );

  const styles = $derived(
    toStyle(
      {
        ...optionals.variables,
        "--isometric-cylinder-size": getCorrectValue(size),
        "--isometric-cylinder-depth": getCorrectValue(depth),
        "--isometric-cylinder-color": color,
      },
      style,
    ),
  );
</script>

<svelte:element
  this={as}
  bind:this={ref}
  {...rest}
  class={["isometric-cylinder", optionals.classes, className]}
  style={styles}
>
  <div class="isometric-cylinder-cap">{@render children?.()}</div>
</svelte:element>
