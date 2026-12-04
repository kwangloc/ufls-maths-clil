// Learning path on worksheet.html: the three steps under the breadcrumb and
// "What's next" after the questions. Links here are ordinary page links.
import React from "react";
import { createRoot } from "react-dom/client";
import { NextSteps, PathSteps } from "./components/LearningPath.jsx";
import {
  STEPS,
  getGradeNextStepsForWorksheet,
  getGradePathStepsForWorksheet,
  getNextStepsForWorksheet,
  getPathStepsForWorksheet,
} from "./learningPath";
import { getTermSet } from "./termSets";
import "./learning-path.css";

const params = new URLSearchParams(window.location.search);
const worksheetId = params.get("lesson");
const requestedGrade = Number(params.get("grade"));
const grade = [7, 8].includes(requestedGrade) ? requestedGrade : 6;
const termSet = grade === 6 ? null : getTermSet(grade);
const steps = termSet
  ? getGradePathStepsForWorksheet(termSet, worksheetId)
  : getPathStepsForWorksheet(worksheetId);
const next = termSet
  ? getGradeNextStepsForWorksheet(termSet, worksheetId)
  : getNextStepsForWorksheet(worksheetId);

const pathMount = document.getElementById("learning-path");
if (pathMount && steps) {
  createRoot(pathMount).render(
    <React.StrictMode>
      <PathSteps steps={steps} current={STEPS.APPLY} />
    </React.StrictMode>,
  );
}

const nextMount = document.getElementById("next-steps");
if (nextMount && next) {
  createRoot(nextMount).render(
    <React.StrictMode>
      <NextSteps {...next} />
    </React.StrictMode>,
  );
}
