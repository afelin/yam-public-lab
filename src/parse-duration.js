const DURATION_PATTERN = /^(?:([0-9]+)h)?(?:([0-9]+)m)?(?:([0-9]+)s)?$/;

export function parseDuration(input) {
  if (typeof input !== "string" || input.length === 0) {
    throw new RangeError("Duration must be a non-empty string");
  }

  const match = DURATION_PATTERN.exec(input);
  if (match === null) {
    throw new RangeError(`Invalid duration: ${JSON.stringify(input)}`);
  }

  const hours = match[1] === undefined ? 0 : Number(match[1]);
  const minutes = match[2] === undefined ? 0 : Number(match[2]);
  const seconds = match[3] === undefined ? 0 : Number(match[3]);

  return hours * 3600 + minutes * 60 + seconds;
}
