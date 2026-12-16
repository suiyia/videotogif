'use strict';

// Accept decimal quantities and reject empty fields or oversized lists.
function list(input) {
  const fields = input.split(',');
  if (fields.length > 100) throw Error('Use up to 100 values.');
  return fields.map((token) => {
    const s = token.trim();
    if (
      !/^(?:\d+(?:\.\d{1,3})?|\.\d{1,3})$/.test(s) ||
      Number(s) <= 0 ||
      Number(s) > 1000000
    )
      throw Error(
        'Use positive decimals up to 1000000 with at most three decimal places.',
      );
    return Number(s);
  });
}
// Keep display precision consistent across the timeline.
function fmt(amount) {
  return String(Number(amount.toFixed(3)));
}

// Keep the UI, exported JSON and command-line examples in sync.
function result(value, caption, columns, rows) {
  return { value, caption, columns, rows };
}
// Choose a clip duration and compare how many frames different GIF export rates will sample.
function calculate(input) {
  if (typeof input !== 'string' || !input.trim() || input.length > 500)
    throw Error('Enter between 1 and 500 characters.');
  input = input.trim();
  const [seconds, ...rates] = list(input);
  if (!rates.length || !rates.every((n) => Number.isInteger(n) && n <= 240))
    throw Error('Enter duration and at least one integer rate up to 240 fps.');
  const rows = rates.map((fps) => {
    const raw = seconds * fps;
    const count = Math.max(1, Math.ceil(raw - Number.EPSILON * raw));
    return [
      fps + ' fps',
      String(count),
      fmt(1000 / fps) + ' ms',
      fmt((count - 1) / fps) + ' s',
    ];
  });
  return result(
    seconds + ' s',
    'Clip duration · sampling starts at zero',
    ['Rate', 'Frames', 'Interval', 'Last sample'],
    rows,
  );
}
if (typeof module !== 'undefined') module.exports = calculate;
