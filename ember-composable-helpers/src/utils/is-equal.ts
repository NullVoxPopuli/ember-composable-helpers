function equals(a: unknown, b: unknown): boolean {
  if (hasIsEqual(a)) {
    return a.isEqual(b);
  }

  if (a instanceof Date && b instanceof Date) {
    return a.getTime() === b.getTime();
  }

  return a === b;
}

function hasIsEqual(
  value: unknown,
): value is { isEqual(other: unknown): boolean } {
  return typeof (value as { isEqual?: unknown } | null)?.isEqual === 'function';
}

export default function isEqual(
  firstValue: unknown,
  secondValue: unknown,
  useDeepEqual = false,
) {
  if (useDeepEqual) {
    return JSON.stringify(firstValue) === JSON.stringify(secondValue);
  } else {
    return equals(firstValue, secondValue) || equals(secondValue, firstValue);
  }
}
