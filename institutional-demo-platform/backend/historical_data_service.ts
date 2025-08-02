let tape = [];
export function recordEvent(e) { tape.push(e); }
export function getReplay(start,end) { return tape.slice(start,end); }
