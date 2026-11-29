import React from "react";
import { Calculator } from "lucide-react";
import VolumeChapterPage from "../components/VolumeChapterPage";
import TermSearch from "../components/TermSearch";

export default function TermsPage({ lessons, terms, onOpenChapter, onOpenLesson }) {
  return (
    <VolumeChapterPage
      eyebrow={
        <>
          <Calculator size={14} /> YOUR MATHS GLOSSARY
        </>
      }
      title="Maths terms, <em>made clear.</em>"
      description="Build your mathematical vocabulary in English and Vietnamese."
      volumeId="volume-1"
      onOpenChapter={onOpenChapter}
      headingAside={<TermSearch terms={terms} onOpenLesson={onOpenLesson} />}
    />
  );
}
