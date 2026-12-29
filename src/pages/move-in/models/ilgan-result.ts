import type { StemId } from '../constants';

export type BirthDateError = 'not-exist' | 'before-1900' | 'future';

export type IlganResult = { ok: true; stem: StemId } | { ok: false; error: BirthDateError };
