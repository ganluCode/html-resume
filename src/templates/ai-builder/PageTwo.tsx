import { Page, View, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { PageHeader } from './PageHeader';
import { PageFooter } from './PageFooter';
import { CareerTimeline, CareerStage } from './CareerTimeline';
import { StrengthMatrix, StrengthGroup } from './StrengthMatrix';
import { SystemImpact, SystemImpactMetric } from './SystemImpact';
import { MethodologyGrid, Method } from './MethodologyGrid';
import { Education, EducationData } from './Education';
import type { AiBuilderLabels } from './labels';

const t = aiBuilderTokens;
const MM_TO_PT = 2.8346;

export interface PageTwoProps {
  careerEvolution: CareerStage[];
  strengths: StrengthGroup[];
  systemImpact: SystemImpactMetric[];
  methodology: Method[];
  education: EducationData;
  labels: AiBuilderLabels;
}

const styles = StyleSheet.create({
  page: {
    paddingTop: t.spacing.pagePaddingTopMm * MM_TO_PT,
    paddingBottom: t.spacing.pagePaddingBottomMm * MM_TO_PT,
    paddingLeft: t.spacing.pagePaddingLeftMm * MM_TO_PT,
    paddingRight: t.spacing.pagePaddingRightMm * MM_TO_PT,
    backgroundColor: t.color.bg,
  },
  // 弹性空白：把页脚顶到页面最底部
  spacer: {
    flexGrow: 1,
  },
});

export function PageTwo({
  careerEvolution,
  strengths,
  systemImpact,
  methodology,
  education,
  labels,
}: PageTwoProps) {
  return (
    <Page size="A4" style={styles.page}>
      <PageHeader current={2} total={2} title={labels.documentTitle} />
      <CareerTimeline stages={careerEvolution} title={labels.careerEvolution} />
      <StrengthMatrix strengths={strengths} title={labels.engineeringStrengths} />
      <SystemImpact metrics={systemImpact} title={labels.systemImpact} />
      <MethodologyGrid methods={methodology} title={labels.engineeringMethodology} />
      <Education education={education} title={labels.education} />
      <View style={styles.spacer} />
      <PageFooter text={labels.footer} />
    </Page>
  );
}
