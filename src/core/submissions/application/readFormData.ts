/** Missing and non-text entries become '', so schemas report one consistent "required" error. */
export const readText = (formData: FormData, name: string): string => {
  const value = formData.get(name);
  return typeof value === 'string' ? value : '';
};

export const readTexts = <Name extends string>(formData: FormData, names: readonly Name[]) =>
  Object.fromEntries(names.map((name) => [name, readText(formData, name)]));
