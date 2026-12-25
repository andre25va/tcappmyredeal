import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export function BetaPortalTabs({
  homePath,
  messagesPath,
}: {
  homePath: string;
  messagesPath: string;
}) {
  const { pathname } = useLocation();
  const onMessages = pathname === messagesPath;
  return (
    <nav className="beta-portal-tabs" aria-label="Portal">
      <Link to={homePath} className={!onMessages ? 'on' : ''}>
        Home
      </Link>
      <Link to={messagesPath} className={onMessages ? 'on' : ''}>
        Messages
      </Link>
    </nav>
  );
}