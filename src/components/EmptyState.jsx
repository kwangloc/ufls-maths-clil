import React from "react";
import { Search } from "lucide-react";
import { useT } from "../i18n";

export default function EmptyState({ text }) {
  const t = useT();
  return (
    <div className="empty-state">
      <Search size={24} />
      <strong>{t("empty.title")}</strong>
      <p>{text}</p>
    </div>
  );
}
