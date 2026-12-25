import { getBetaDeal } from '../data/deals';
import { useDealId } from './useDealId';

export function useBetaDeal() {
  return getBetaDeal(useDealId());
}