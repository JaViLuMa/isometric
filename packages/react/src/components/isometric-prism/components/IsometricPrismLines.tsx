"use client";

import { createContext, useContext } from "react";
import type { CSSProperties, PropsWithChildren } from "react";

const IsometricPrismContext = createContext(0);

/** Tells the top and the bottom how many walls the prism has. */
export const IsometricPrismProvider = (
  props: PropsWithChildren<{ sides: number }>,
) => {
  const { sides, children } = props;

  return (
    <IsometricPrismContext value={sides}>{children}</IsometricPrismContext>
  );
};

/** The border of the top or the bottom, drawn with one line per wall. */
export const IsometricPrismLines = () => {
  const sides = useContext(IsometricPrismContext);
  const lines = Array.from({ length: sides }, (_, index) => index + 1);

  return lines.map((line) => (
    <div
      className="isometric-prism-line"
      key={line}
      style={{ "--isometric-prism-side": line.toString() } as CSSProperties}
    />
  ));
};
