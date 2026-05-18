import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { FONT_INTER } from './fonts';

const t = aiBuilderTokens;

export interface Experiment {
  title: string;
  description: string;
}

export interface ExperimentsGridProps {
  experiments: Experiment[];
}

const styles = StyleSheet.create({
  container: {
    marginBottom: t.spacing.section,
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: t.spacing.gap,
  },
  card: {
    width: '48.5%',
    backgroundColor: t.color.bgCard,
    borderWidth: 1,
    borderColor: t.color.border,
    borderRadius: 12,
    padding: t.spacing.cardPadding,
  },
  cardTitle: {
    fontFamily: FONT_INTER,
    fontWeight: 700,
    fontSize: t.fontSize.md,
    color: t.color.textMain,
    marginBottom: 3,
  },
  cardDescription: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.xs,
    color: t.color.textMuted,
    lineHeight: 1.5,
  },
});

export function ExperimentsGrid({ experiments }: ExperimentsGridProps) {
  return (
    <View style={styles.container}>
      <View style={styles.sectionHeader}>
        <View style={styles.accentBar} />
        <Text style={styles.sectionTitle}>Selected Experiments</Text>
      </View>

      <View style={styles.grid}>
        {experiments.map((exp, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.cardTitle}>{exp.title}</Text>
            <Text style={styles.cardDescription}>{exp.description}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
