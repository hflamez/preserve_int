import type { FC, ReactNode } from 'react';

type SocialLinkProps = { url?: string; children: ReactNode };

export const SocialLink: FC<SocialLinkProps> = ({ url, children }) => {
  if (!url) return <span>{children}</span>;

  return (
    <a href={url} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
};
