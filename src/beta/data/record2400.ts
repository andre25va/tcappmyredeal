/** @deprecated Use `recordForDisplay` from `dealViews`. */
import { DEFAULT_DEAL_ID } from './deals';
import { recordForDisplay, type DealRecordItem } from './deals/dealViews';

export type { DealRecordItem };

export const DEAL_RECORD_2400_SEED = recordForDisplay(DEFAULT_DEAL_ID);