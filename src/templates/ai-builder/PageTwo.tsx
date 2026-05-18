import { Page, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { PageHeader } from './PageHeader';
import { PageFooter } from './PageFooter';
import { CareerTimeline, CareerStage } from './CareerTimeline';
import { StrengthMatrix, StrengthGroup } from './StrengthMatrix';
import { SystemImpact, SystemImpactMetric } from './SystemImpact';
import { MethodologyGrid, Method } from './MethodologyGrid';
import { Education, EducationData } from './Education';

const t = aiBuilderTokens;
const MM_TO_PT = 2.8346;

export interface PageTwoProps {
  careerEvolution: CareerStage[];
  strengths: StrengthGroup[];
  systemImpact: SystemImpactMetric[];
  methodology: Method[];
  education: EducationData;
  footerText?: string;
}

const styles = StyleSheet.create({
  page: {
    paddingTop: t.spacing.pagePaddingTopMm * MM_TO_PT,
    paddingBottom: t.spacing.pagePaddingBottomMm * MM_TO_PT,
    paddingLeft: t.spacing.pagePaddingLeftMm * MM_TO_PT,
    paddingRight: t.spacing.pagePaddingRightMm * MM_TO_PT,
    backgroundColor: t.color.bg,
  },
});

export function PageTwo({
  careerEvolution,
  strengths,
  systemImpact,
  methodology,
  education,
  footerText = '',
}: PageTwoProps) {
  return (
    <Page size="A4" style={styles.page}>
      <PageHeader current={2} total={2} />
      <CareerTimeline stages={careerEvolution} />
      <StrengthMatrix strengths={strengths} />
      <SystemImpact metrics={systemImpact} />
      <MethodologyGrid methods={methodology} />
      <Education education={education} />
      <PageFooter text={footerText} />
    </Page>
  );
}
