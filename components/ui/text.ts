/** Fills "{key}" placeholders from templates.json labels, e.g. fill("Step {current} of {total}", { current: 1, total: 3 }) */
export function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}

/** US digit grouping for money ("12,345"), the same on the server and in the browser */
export const formatNumber = (value: number) => Math.round(value).toLocaleString("en-US");
