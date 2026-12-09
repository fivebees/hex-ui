import type { ReactNode } from "react";

export type PortalRole = "admin" | "klient";

export type MaterialStatusKind = "" | "done" | "live" | "off" | "no";

export type PortalMaterial = {
  id: string;
  group: string;
  type: string;
  title: string;
  description: string;
  status: string;
  statusKind: MaterialStatusKind;
  meta: string;
};

export type PortalClient = {
  id: string;
  name: string;
  mark: string;
  keeper: string;
  materials: number;
  waiting: string;
  lastChange: string;
  host: string;
};

export type ScheduleSpan = {
  start: string;
  end: string;
};

export type ScheduleRow = {
  title: string;
  who: string;
  span?: ScheduleSpan;
  more?: ScheduleSpan[];
  milestones?: string[];
  withClient?: boolean;
  ongoing?: boolean;
};

export type PortalDocumentPart = {
  id: string;
  title: string;
};

export type PortalView = "klienci" | "start" | "harmonogram";

export type PortalThemeName = "fivebees" | "honey" | "solver";

export type PortalBrand = {
  name: string;
  mark?: string;
  logo?: ReactNode;
};

export type PortalAdminAccount = {
  name: string;
  roleLabel: string;
  initials: string;
  menuLabel: string;
};

export type PortalKeeper = {
  name: string;
  initials: string;
};
