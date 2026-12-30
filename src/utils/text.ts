/** Minúsculas y sin tildes, para que "sofia" encuentre "Sofía". */
export const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
