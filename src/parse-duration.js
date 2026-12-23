const DURATION_PATTERN = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/;

export function parseDuration(input) {
  if (typeof input !== "string") {
    throw new RangeError("Invalid duration");
  }

  const match = DURATION_PATTERN.exec(input);
  if (match === null) {
    throw new RangeError("Invalid duration");
  }

  const [, hoursText, minutesText, secondsText] = match;
  if (
    hoursText === undefined &&
    minutesText === undefined &&
    secondsText === undefined
  ) {
    throw new RangeError("Invalid duration");
  }

  const hours = hoursText === undefined ? 0 : Number(hoursText);
  const minutes = minutesText === undefined ? 0 : Number(minutesText);
  const seconds = secondsText === undefined ? 0 : Number(secondsText);

  return hours * 3600 + minutes * 60 + seconds;
}
