export const formatterStr = (value: number | undefined): string => {
  return value ? value.toLocaleString("en-US") : "";
};
