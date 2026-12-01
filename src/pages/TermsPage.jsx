import React from "react";
import { Calculator } from "lucide-react";
import VolumeChapterPage from "../components/VolumeChapterPage";
import TermSearch from "../components/TermSearch";
import { ALL_TERMS } from "../termSets";
import { useT } from "../i18n";

// The chapters of one grade's Maths terms; `termSet` comes from termSets.js.
export default function TermsPage({ termSet, onOpenChapter, onOpenLesson }) {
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
      volumes={termSet.volumes}
      onOpenChapter={onOpenChapter}
      headingAside={
        <TermSearch terms={ALL_TERMS} grade={termSet.grade} onOpenLesson={onOpenLesson} />
      }
    />
  );
}
