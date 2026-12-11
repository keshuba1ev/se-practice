import { validate } from './validate.js';
import { output } from './output.js';
/** Pure hypothetical quote: no mutation and no persistence. */
export function quote(input) {
  const checked = validate(input);
  if (checked.status !== 'valid') return output(checked.status, checked.free);
  if (checked.request > checked.free) return output('insufficient', checked.free);
  return output('eligible', checked.free - checked.request);
}
