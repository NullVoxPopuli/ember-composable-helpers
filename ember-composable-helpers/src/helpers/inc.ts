import { helper } from '@ember/component/helper';

export function inc([step, val]: [number | undefined, number?]) {
  if (val == null || (val as unknown) === '') {
    val = step;
    step = undefined;
  }

  val = Number(val);

  if (isNaN(val)) {
    return;
  }

  if (step === undefined) {
    step = 1;
  }

  return val + step;
}

export default helper(inc);
