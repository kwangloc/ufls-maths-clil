import React from "react";
import { Calculator } from "lucide-react";
import VolumeChapterPage from "../components/VolumeChapterPage";
import TermSearch from "../components/TermSearch";
import { useT } from "../i18n";

export default function TermsPage({ lessons, terms, onOpenChapter, onOpenLesson }) {
  const t = useT();
  return (
    <VolumeChapterPage
      eyebrow={
        <>
          <Calculator size={14} /> {t("terms.eyebrow")}
        </>
      }
      title={t("terms.title")}
      description={t("terms.description")}
      volumeId="volume-1"
      onOpenChapter={onOpenChapter}
      headingAside={<TermSearch terms={terms} onOpenLesson={onOpenLesson} />}
    />
  );
}
