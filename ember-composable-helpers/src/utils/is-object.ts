export default function isObject(val: unknown) {
  return (
    typeof val === 'object' &&
    val !== null &&
    !Array.isArray(val) &&
    !(val instanceof Date) &&
    !(val instanceof Error) &&
    !(val instanceof RegExp)
  );
}
