/** @deprecated Use `getBetaDeal` + `dealViews.contractVersionView`. */
import { deal2400 } from './deals/deal2400';
import { DEFAULT_DEAL_ID } from './deals';
import {
  contractPageImageUrls,
  contractRouteFor,
  contractVersionByRoute,
  contractVersionView,
  type ContractVersionView,
} from './deals/dealViews';

export type ContractVersionId = string;

export type ContractVersion2400 = ContractVersionView;

export const CONTRACT_2400_PAGE_COUNT = deal2400.contractVersions[0]?.pageCount ?? 16;

export const CONTRACT_2400_VERSIONS: Record<string, ContractVersionView> = Object.fromEntries(
  deal2400.contractVersions.map((v) => {
    const view = contractVersionView(deal2400, v.id)!;
    return [v.id, view];
  }),
);

export const EXECUTED_CONTRACT_2400_ROUTE = contractRouteFor(DEFAULT_DEAL_ID, 'executed');
export const EXECUTED_CONTRACT_2400_PDF = CONTRACT_2400_VERSIONS.executed.pdf;

export { contractPageImageUrls, contractVersionByRoute };

export function contractVersionById(id: string | undefined): ContractVersionView | null {
  if (!id) return null;
  return contractVersionView(deal2400, id);
}