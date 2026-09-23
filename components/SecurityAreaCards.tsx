"use client";

import {
  BadgeCheck,
  CreditCard,
  FolderLock,
  GlobeLock,
  Grid2X2,
  LockKeyhole,
  Mail,
  Shield,
  ShieldCheck,
  Siren,
  Smartphone,
  WalletCards,
  ChevronRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const SECURITY_AREA_ICONS: Record<string, LucideIcon> = {
  "Account Security": LockKeyhole,
  "Device & Mobile Security": Smartphone,
  "Scam, Phishing & Social Engineering": Mail,
  "Financial & Payment Security": CreditCard,
  "Privacy & Personal Data": Shield,
  "Network & Internet Security": GlobeLock,
  "Crypto & Digital Asset Security": WalletCards,
  "Identity Protection": BadgeCheck,
  "Incident Response & Recovery": Siren,
  "Business & Organization Security": FolderLock,
};

export type SecurityAreaCardItem = {
  name: string;
  count: number | string;
  meta?: string;
};

type Props = {
  items: SecurityAreaCardItem[];
  selected?: string;
  onSelect?: (name: string) => void;
  allLabel?: string;
  allCount?: number | string;
  showChevron?: boolean;
  className?: string;
};

export default function SecurityAreaCards({
  items,
  selected,
  onSelect,
  allLabel = "All areas",
  allCount,
  showChevron = true,
  className = "",
}: Props) {
  const allSelected = selected === allLabel;
  const renderCard = (item: SecurityAreaCardItem, isAll = false) => {
    const Icon = isAll ? Grid2X2 : SECURITY_AREA_ICONS[item.name] ?? ShieldCheck;
    const isSelected = isAll ? allSelected : selected === item.name;
    const content = (
      <>
        <span className="security-area-card-icon" aria-hidden="true">
          <Icon size={24} strokeWidth={2.2} />
        </span>
        <span className="security-area-card-divider" aria-hidden="true" />
        <span className="security-area-card-content">
          <strong>{isAll ? allLabel : item.name}</strong>
          {item.meta ? <small>{item.meta}</small> : null}
        </span>
        <span className="security-area-card-count">{item.count}</span>
        {showChevron && onSelect ? (
          <ChevronRight className="security-area-card-chevron" size={20} strokeWidth={2} aria-hidden="true" />
        ) : null}
      </>
    );

    if (onSelect) {
      return (
        <button
          type="button"
          key={item.name}
          className={"button secondary security-area-card" + (isSelected ? " selected" : "")}
          onClick={() => onSelect(isAll ? allLabel : item.name)}
          aria-pressed={isSelected}
        >
          {content}
        </button>
      );
    }

    return (
      <div key={item.name} className={"security-area-card" + (isSelected ? " selected" : "")}>
        {content}
      </div>
    );
  };

  return (
    <div className={"security-area-cards " + className} aria-label="Security areas">
      {allCount !== undefined ? renderCard({ name: allLabel, count: allCount }, true) : null}
      {items.map((item) => renderCard(item))}
    </div>
  );
}
