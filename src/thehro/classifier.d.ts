export type Model = { bias: number; weights: Map<string, number> };
export const model: Model;
export function predict(m: Model, text: string): { probability: number; top: string[] };
