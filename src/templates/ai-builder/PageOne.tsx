import { Page, View, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { PageHeader } from './PageHeader';
import { PageFooter } from './PageFooter';
import { ResumeHeader } from './ResumeHeader';
import { SkillTags } from './SkillTags';
import { FeaturedProject, Highlight } from './FeaturedProject';
import { ExperimentsGrid, Experiment } from './ExperimentsGrid';
import { PhilosophyCard } from './PhilosophyCard';
import type { Metric } from './MetricsRow';
import type { WorkflowStep } from './WorkflowDiagram';
import type { AiBuilderLabels } from './labels';

const t = aiBuilderTokens;
const MM_TO_PT = 2.8346;

interface Contact {
  type: string;
  label: string;
  value: string;
}

interface Profile {
  nameCn: string;
  nameEn: string;
  title: string;
  subtitle: string;
  summary: string;
  contacts: Contact[];
}

interface Capabilities {
  aiEngineering: string[];
  engineeringStack: string[];
}

interface FeaturedProjectData {
  name: string;
  subtitle: string;
  link: string;
  description: string;
  workflowSteps: WorkflowStep[];
  terminalLogs: string[];
  metrics: Metric[];
  highlights: Highlight[];
}

export interface PageOneProps {
  profile: Profile;
  capabilities: Capabilities;
  featuredProject: FeaturedProjectData;
  experiments: Experiment[];
  philosophy: string[];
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
  // 底部：精选项目 + 工程理念 左右并排
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 10,
  },
});

export function PageOne({
  profile,
  capabilities,
  featuredProject,
  experiments,
  philosophy,
  labels,
}: PageOneProps) {
  return (
    <Page size="A4" style={styles.page}>
      <PageHeader current={1} total={2} title={labels.documentTitle} />
      <ResumeHeader
        nameCn={profile.nameCn}
        nameEn={profile.nameEn}
        title={profile.title}
        subtitle={profile.subtitle}
        summary={profile.summary}
        contacts={profile.contacts}
      />
      <SkillTags
        aiEngineering={capabilities.aiEngineering}
        engineeringStack={capabilities.engineeringStack}
        title={labels.coreCapabilities}
        aiLabel={labels.aiEngineering}
        stackLabel={labels.engineeringStack}
      />
      <FeaturedProject
        name={featuredProject.name}
        subtitle={featuredProject.subtitle}
        link={featuredProject.link}
        description={featuredProject.description}
        workflowSteps={featuredProject.workflowSteps}
        terminalLogs={featuredProject.terminalLogs}
        metrics={featuredProject.metrics}
        highlights={featuredProject.highlights}
        title={labels.featuredProject}
      />
      <View style={styles.bottomRow}>
        <ExperimentsGrid experiments={experiments} title={labels.selectedExperiments} />
        <PhilosophyCard lines={philosophy} title={labels.engineeringPhilosophy} />
      </View>
      <PageFooter text={labels.footer} />
    </Page>
  );
}
