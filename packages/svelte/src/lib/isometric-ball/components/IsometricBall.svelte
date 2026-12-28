<script lang="ts">
  import { getCorrectValue } from "isometric-core";
  import { getOptionals } from "../../internal/get-optionals.ts";
  import { toStyle } from "../../internal/to-style.ts";
  import type {
    ElementTag,
    PolymorphicProps,
  } from "../../types/polymorphic.types.ts";
  import type { IsometricBallBaseProps } from "../types/isometric-ball.types.ts";

  let {
    as = "div",
    ref = $bindable(null),
    class: className,
    style,
    children,
    size,
    color = "#000",
    position,
    shadow,
    shadowAnimation,
    ...rest
  }: PolymorphicProps<ElementTag, IsometricBallBaseProps> = $props();

  const optionals = $derived(
    getOptionals({ position, shadow, shadowAnimation }),
  );

  const styles = $derived(
    toStyle(
      {
        ...optionals.variables,
        "--isometric-ball-size": getCorrectValue(size),
        "--isometric-ball-color": color,
      },
      style,
    ),
  );
</script>

<svelte:element
  this={as}
  bind:this={ref}
  {...rest}
  class={["isometric-ball", optionals.classes, className]}
  style={styles}
>
  {@render children?.()}
</svelte:element>
