import type { CSSVariables } from "isometric-core";

export function toStyle(variables: CSSVariables, style?: string | null) {
  const userDefinedVariables = Object.entries(variables).map(
    ([variable, variableStyle]) => `${variable}: ${variableStyle}`,
  );

  return [...userDefinedVariables, style].filter(Boolean).join("; ");
}
