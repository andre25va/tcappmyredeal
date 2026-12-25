import { useParams } from 'react-router-dom';
import { DEFAULT_DEAL_ID } from '../data/deals';

export function useDealId(): string {
  const { dealId } = useParams();
  return dealId ?? DEFAULT_DEAL_ID;
}