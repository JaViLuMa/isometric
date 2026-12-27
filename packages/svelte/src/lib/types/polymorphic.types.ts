import type { Component } from "svelte";
import type { HTMLAttributes, SvelteHTMLElements } from "svelte/elements";

export type ElementTag = keyof SvelteHTMLElements & keyof HTMLElementTagNameMap;

// Attributes that only some elements have such as "href", "type", etc.
type OwnAttributes = {
  [Tag in ElementTag]: Omit<
    SvelteHTMLElements[Tag],
    keyof HTMLAttributes<HTMLElement>
  >;
};

export type PolymorphicProps<Tag extends ElementTag, Props> = Props & {
  as?: Tag | undefined;
  ref?: HTMLElementTagNameMap[Tag] | null | undefined;
} & HTMLAttributes<HTMLElementTagNameMap[Tag]> &
  Omit<OwnAttributes[Tag], keyof Props>;

// Old Svelte internal Typescript props and also what 'new' returns
interface ComponentInstance {
  $$prop_def: unknown;
  $$events_def: unknown;
  $$slot_def: unknown;
  $$bindings?: "ref";
  $on(type: string, handler: unknown): () => void;
}

// Exported component type since Svelte prop checker can't keep 'Tag' generic there
export interface PolymorphicComponent<Props> {
  new <Tag extends ElementTag = "div">(options: {
    target: unknown;
    props?: PolymorphicProps<Tag, Props>;
  }): ComponentInstance;
  <Tag extends ElementTag = "div">(
    internals: unknown,
    props: PolymorphicProps<Tag, Props>,
  ): ReturnType<Component>;
}
