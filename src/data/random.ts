/** Toma un elemento de forma cíclica: el mismo índice da siempre el mismo valor. */
export const pick = <T>(items: readonly T[], index: number): T => items[index % items.length];
