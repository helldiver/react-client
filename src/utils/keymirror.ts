export default function keymirror<E>(prefix: string = '', input: E): { readonly [key in keyof E]: string } {
  const types: any = {};

  for (const key of Object.keys(input)) {
    types[key] = `${prefix}_${key}`;
  }

  return types;
}
