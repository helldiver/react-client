export function isEqualArr(arr1: string[], arr2: string[]): boolean {
  if (arr1.length !== arr2.length) {
    return false;
  }

  const map = arr1.reduce(
    (m, curr) => {
      m[curr] = 1;
      return m;
    },
    {} as any,
  );

  for (const item of arr2) {
    if (!map[item]) {
      return false;
    }
    map[item] += 1;
  }

  for (const key in map) {
    if (map[key] === 1) {
      return false;
    }
  }
  return true;
}
