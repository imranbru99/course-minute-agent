export const MAX_REQUIRED = 600;
export const MAX_SESSION = 240;
export const MAX_RAW = 2400;

export function assertRequired(required: number) {
  if (!Number.isInteger(required) || required < 1 || required > MAX_REQUIRED) {
    throw new Error(`Required minutes must be a whole number from 1 to ${MAX_REQUIRED}.`);
  }
}

export function assertSessionMinutes(minutes: number) {
  if (!Number.isInteger(minutes) || minutes < 1 || minutes > MAX_SESSION) {
    throw new Error(`A logged session must be a whole number of minutes from 1 to ${MAX_SESSION}.`);
  }
}

export function assertRawSum(done: number) {
  if (!Number.isInteger(done) || done < 0 || done > MAX_RAW) {
    throw new Error(`The raw sum must be a whole number from 0 to ${MAX_RAW}.`);
  }
}

/** Uncapped whole percent: round(100 × done ÷ required). */
export function rawWholePercent(done: number, required: number) {
  assertRequired(required);
  assertRawSum(done);
  return Math.round((done / required) * 100);
}

/**
 * COURSE_PCT is the whole percent written into the filed sentence.
 * It is done divided by required, rounded, then capped at 100.
 * The raw minute sum is stored separately and is not capped.
 */
export function COURSE_PCT(done: number, required: number) {
  return Math.min(rawWholePercent(done, required), 100);
}

export function filedLine(done: number, required: number) {
  return `${done} of ${required}, ${COURSE_PCT(done, required)} percent`;
}
