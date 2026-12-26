import { Navigate, useParams } from 'react-router-dom';

/** Legacy unlock URLs → unified client login. */
export function BetaPortalUnlockPage() {
  const { side } = useParams<{ side: string }>();
  const from =
    side === 'seller'
      ? '/beta/portal/joshua'
      : side === 'buyer'
        ? '/beta/portal/buyer'
        : undefined;
  return <Navigate to="/beta/portal/login" replace state={from ? { from } : undefined} />;
}