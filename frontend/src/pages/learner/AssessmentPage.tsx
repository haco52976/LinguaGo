import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { linguagoApi } from '@/services/linguagoApi';
import { getPublishedSpace } from '@/utils/learningUtils';
import { AssessmentHub } from '@/features/assessment/AssessmentHub';
import { AssessmentSubPages } from '@/features/assessment/AssessmentSubPages';
import { PreExamBriefingModal } from '@/features/assessment/PreExamBriefingModal';
import type {
  ExamBriefingTarget,
  PgHistoryItem,
  PgTestItem,
} from '@/features/assessment/assessmentTypes';

export function AssessmentPage() {
  const { state, showToast } = useApp();
  const navigate = useNavigate();
  const { section } = useParams();

  const [pgTests, setPgTests] = useState<PgTestItem[]>([]);
  const [pgHistory, setPgHistory] = useState<PgHistoryItem[]>([]);
  const [briefingTarget, setBriefingTarget] = useState<ExamBriefingTarget | null>(null);

  useEffect(() => {
    let active = true;
    linguagoApi
      .listPgAssessments()
      .then(res => {
        if (!active) return;
        setPgTests(res.items || []);
        setPgHistory(res.history || []);
      })
      .catch(() => {
        // non-blocking fallback if offline
      });
    return () => {
      active = false;
    };
  }, [section]);

  if (!state) return null;
  const pub = getPublishedSpace(state);

  const handleStartFromBriefing = (mode: 'exam' | 'practice') => {
    if (!briefingTarget) return;
    const { source, id, fromParam } = briefingTarget;
    setBriefingTarget(null);
    const qs = new URLSearchParams({ mode });
    if (fromParam) qs.set('from', fromParam);
    navigate(`/exam/${source}/${id}?${qs.toString()}`);
  };

  return (
    <>
      {section ? (
        <AssessmentSubPages
          section={section}
          pub={pub}
          pgTests={pgTests}
          pgHistory={pgHistory}
          onRequestBriefing={setBriefingTarget}
          showToast={showToast}
        />
      ) : (
        <AssessmentHub
          appState={state}
          pub={pub}
          pgTests={pgTests}
          pgHistory={pgHistory}
          onRequestBriefing={setBriefingTarget}
        />
      )}

      <PreExamBriefingModal
        target={briefingTarget}
        onClose={() => setBriefingTarget(null)}
        onStart={handleStartFromBriefing}
      />
    </>
  );
}
