import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { FONT_INTER, FONT_NOTO_SANS_SC } from './fonts';
import { MetricsRow, Metric } from './MetricsRow';
import { WorkflowDiagram } from './WorkflowDiagram';
import { TerminalCard } from './TerminalCard';

const t = aiBuilderTokens;

export interface FeaturedProjectProps {
  name: string;
  subtitle: string;
  link: string;
  description: string;
  workflowSteps: string[];
  terminalLogs: string[];
  metrics: Metric[];
  highlights: string[];
}

const styles = StyleSheet.create({
  container: {
    marginBottom: t.spacing.section,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  accentBar: {
    width: 3,
    height: 12,
    backgroundColor: t.color.primary,
    borderRadius: 2,
    marginRight: 6,
  },
  sectionTitle: {
    fontFamily: FONT_INTER,
    fontWeight: 700,
    fontSize: t.fontSize.base,
    color: t.color.textMain,
  },
  columns: {
    flexDirection: 'row',
    gap: 10,
  },
  leftCol: {
    flex: 1.05,
  },
  rightCol: {
    flex: 0.95,
  },
  projectName: {
    fontFamily: FONT_NOTO_SANS_SC,
    fontWeight: 700,
    fontSize: t.fontSize.lg,
    color: t.color.textMain,
    marginBottom: 2,
  },
  projectSubtitle: {
    fontFamily: FONT_INTER,
    fontWeight: 600,
    fontSize: t.fontSize.sm,
    color: t.color.primary,
    marginBottom: 2,
  },
  projectLink: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.xs,
    color: t.color.textMuted,
    marginBottom: 5,
  },
  description: {
    fontFamily: FONT_NOTO_SANS_SC,
    fontSize: t.fontSize.sm,
    color: t.color.textSecondary,
    lineHeight: 1.5,
    marginBottom: 6,
  },
  highlightItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  bullet: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: t.color.primary,
    marginTop: 1.5,
    marginRight: 5,
    flexShrink: 0,
  },
  highlightText: {
    fontFamily: FONT_NOTO_SANS_SC,
    fontSize: t.fontSize.sm,
    color: t.color.textSecondary,
    lineHeight: 1.5,
    flex: 1,
  },
  metricsWrapper: {
    marginTop: 8,
  },
  rightInner: {
    flex: 1,
    justifyContent: 'space-between',
  },
  workflowWrapper: {
    marginBottom: 6,
  },
});

export function FeaturedProject({
  name,
  subtitle,
  link,
  description,
  workflowSteps,
  terminalLogs,
  metrics,
  highlights,
}: FeaturedProjectProps) {
  return (
    <View style={styles.container}>
      <View style={styles.sectionHeader}>
        <View style={styles.accentBar} />
        <Text style={styles.sectionTitle}>Featured Project</Text>
      </View>

      <View style={styles.columns}>
        {/* Left column */}
        <View style={styles.leftCol}>
          <Text style={styles.projectName}>{name}</Text>
          <Text style={styles.projectSubtitle}>{subtitle}</Text>
          <Text style={styles.projectLink}>{link}</Text>
          <Text style={styles.description}>{description}</Text>

          {highlights.map((item, index) => (
            <View key={index} style={styles.highlightItem}>
              <View style={styles.bullet} />
              <Text style={styles.highlightText}>{item}</Text>
            </View>
          ))}

          <View style={styles.metricsWrapper}>
            <MetricsRow metrics={metrics} />
          </View>
        </View>

        {/* Right column */}
        <View style={styles.rightCol}>
          <View style={styles.rightInner}>
            <View style={styles.workflowWrapper}>
              <WorkflowDiagram steps={workflowSteps} />
            </View>
            <TerminalCard lines={terminalLogs} />
          </View>
        </View>
      </View>
    </View>
  );
}
