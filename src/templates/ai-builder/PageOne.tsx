import { Page, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { PageHeader } from './PageHeader';
import { PageFooter } from './PageFooter';
import { ResumeHeader } from './ResumeHeader';
import { SkillTags } from './SkillTags';
import { FeaturedProject } from './FeaturedProject';
import { ExperimentsGrid, Experiment } from './ExperimentsGrid';
import { PhilosophyCard } from './PhilosophyCard';
import type { Metric } from './MetricsRow';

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
  workflowSteps: string[];
  terminalLogs: string[];
  metrics: Metric[];
  highlights: string[];
}

export interface PageOneProps {
  profile: Profile;
  capabilities: Capabilities;
  featuredProject: FeaturedProjectData;
  experiments: Experiment[];
  philosophy: string[];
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

export function PageOne({
  profile,
  capabilities,
  featuredProject,
  experiments,
  philosophy,
}: PageOneProps) {
  const emailContact = profile.contacts.find((c) => c.type === 'email');
  const footerText = `${profile.nameEn} · ${profile.title} · ${emailContact?.value ?? ''}`;

  return (
    <Page size="A4" style={styles.page}>
      <PageHeader current={1} total={2} />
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
      />
      <ExperimentsGrid experiments={experiments} />
      <PhilosophyCard lines={philosophy} />
      <PageFooter text={footerText} />
    </Page>
  );
}
