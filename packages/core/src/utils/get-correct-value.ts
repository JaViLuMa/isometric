export function getCorrectValue(
  value: string | number | undefined,
  unit = "rem",
) {
  if (!value) {
    return `0${unit}`;
  }

  if (typeof value === "number") {
    return `${value}${unit}`;
  }

  const isNumeric = value.trim() !== "" && Number.isFinite(Number(value));

  return isNumeric ? `${Number(value)}${unit}` : value;
}
