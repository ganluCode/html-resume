import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { SectionHeader } from './SectionHeader';
import { FONT_INTER } from './fonts';
import { ExperimentIcon } from './icons';

const t = aiBuilderTokens;

export interface Experiment {
  icon: string;
  title: string;
  description: string;
  tags: string[];
  link: string;
}

export interface ExperimentsGridProps {
  experiments: Experiment[];
  title?: string;
}

const styles = StyleSheet.create({
  container: {
    flex: 2.3,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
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
  // 每个项目占一行：图标 | 标题+标签 | 描述
  projectRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: t.color.bgCard,
    borderWidth: 1,
    borderColor: t.color.border,
    borderRadius: t.radius.md,
    paddingVertical: 6,
    paddingHorizontal: 8,
    marginBottom: 4,
  },
  iconSquare: {
    width: 20,
    height: 20,
    borderRadius: t.radius.sm,
    backgroundColor: t.color.tagBlueBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  titleCol: {
    width: 145,
    marginRight: 8,
  },
  title: {
    fontFamily: FONT_INTER,
    fontWeight: 700,
    fontSize: t.fontSize.sm,
    color: t.color.textMain,
  },
  tags: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.xxs,
    color: t.color.primary,
    lineHeight: 1.4,
    marginTop: 2,
  },
  descCol: {
    flex: 1,
  },
  description: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.xs,
    color: t.color.textMuted,
    lineHeight: 1.4,
  },
  link: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.xxs,
    color: t.color.primary,
    marginTop: 2,
  },
});

export function ExperimentsGrid({
  experiments,
  title = 'Selected Experiments',
}: ExperimentsGridProps) {
  return (
    <View style={styles.container}>
      <SectionHeader icon="experiments" title={title} />

      {experiments.map((exp, index) => (
        <View key={index} style={styles.projectRow}>
          <View style={styles.iconSquare}>
            <ExperimentIcon type={exp.icon} size={12} color={t.color.primary} />
          </View>
          <View style={styles.titleCol}>
            <Text style={styles.title}>{exp.title}</Text>
            <Text style={styles.tags}>{exp.tags.join(' · ')}</Text>
          </View>
          <View style={styles.descCol}>
            <Text style={styles.description}>{exp.description}</Text>
            <Text style={styles.link}>{exp.link}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}
