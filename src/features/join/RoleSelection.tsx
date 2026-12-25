'use client';

import { createContext, useContext, useMemo, useState, type FC, type ReactNode } from 'react';

type RoleSelection = {
  selectedIds: ReadonlySet<string>;
  selectRole: (id: string) => void;
  toggleRole: (id: string) => void;
};

const RoleSelectionContext = createContext<RoleSelection | null>(null);

const toggle = (ids: ReadonlySet<string>, id: string): ReadonlySet<string> => {
  const next = new Set(ids);
  if (!next.delete(id)) next.add(id);
  return next;
};

type RoleSelectionProviderProps = { children: ReactNode };

/** Shares chosen roles between the role descriptions and the application form further down the page. */
export const RoleSelectionProvider: FC<RoleSelectionProviderProps> = ({ children }) => {
  const [selectedIds, setSelectedIds] = useState<ReadonlySet<string>>(new Set());

  const selection = useMemo<RoleSelection>(
    () => ({
      selectedIds,
      selectRole: (id) => setSelectedIds((current) => new Set([...current, id])),
      toggleRole: (id) => setSelectedIds((current) => toggle(current, id)),
    }),
    [selectedIds],
  );

  return <RoleSelectionContext value={selection}>{children}</RoleSelectionContext>;
};

export const useRoleSelection = (): RoleSelection => {
  const selection = useContext(RoleSelectionContext);
  if (!selection) throw new Error('useRoleSelection must be used within a RoleSelectionProvider');
  return selection;
};
