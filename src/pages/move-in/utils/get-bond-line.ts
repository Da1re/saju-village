import { CAT_BONDS, STEM_IDS, TYPE_BONDS } from '../constants';
import type { StemId, TypeCode } from '../constants';

/** 짝 유형은 첫·끝 글자만 바뀌어 가운데 두 글자가 내 유형과 같으므로 내 유형으로 고른다 */
export function getBondLine(mateStem: StemId, type: TypeCode | null): string {
  const catBond = CAT_BONDS[STEM_IDS.indexOf(mateStem) % CAT_BONDS.length];
  if (!type) return catBond;

  const bondKey = `${type[1] === 'N' ? 'N' : 'S'}${type[2] === 'T' ? 'T' : 'F'}` as const;

  return `${catBond} ${TYPE_BONDS[bondKey]}`;
}
