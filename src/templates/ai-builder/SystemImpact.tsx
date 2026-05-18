import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { FONT_INTER } from './fonts';

const t = aiBuilderTokens;

export interface SystemImpactMetric {
  value: string;
  label: string;
}

export interface SystemImpactProps {
  metrics: SystemImpactMetric[];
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
    fontSize: t.fontSize.base,
    fontWeight: 'bold',
    color: t.color.textMain,
  },
  row: {
    flexDirection: 'row',
    gap: t.spacing.gap,
  },
  card: {
    flex: 1,
    backgroundColor: t.color.bgSoft,
    borderWidth: 1,
    borderColor: t.color.border,
    borderRadius: 12,
    padding: t.spacing.cardPadding,
    alignItems: 'center',
  },
  value: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.xl,
    fontWeight: 'bold',
    color: t.color.primary,
  },
  label: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.xs,
    color: t.color.textMuted,
    marginTop: 2,
  },
});

export function SystemImpact({ metrics }: SystemImpactProps) {
  return (
    <View style={styles.container}>
      <View style={styles.sectionHeader}>
        <View style={styles.accentBar} />
        <Text style={styles.sectionTitle}>System Impact</Text>
      </View>
      <View style={styles.row}>
        {metrics.map((metric, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.value}>{metric.value}</Text>
            <Text style={styles.label}>{metric.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
