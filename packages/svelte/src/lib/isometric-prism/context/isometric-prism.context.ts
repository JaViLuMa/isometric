import { createContext } from "svelte";

export const [getPrismSides, setPrismSides] = createContext<() => number>();
