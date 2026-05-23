import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { SectionHeader } from './SectionHeader';
import { FONT_INTER } from './fonts';
import { ImpactIcon } from './icons';

const t = aiBuilderTokens;

export interface SystemImpactMetric {
  icon: string;
  value: string;
  label: string;
  description: string;
}

export interface SystemImpactProps {
  metrics: SystemImpactMetric[];
  title?: string;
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
  row: {
    flexDirection: 'row',
    gap: t.spacing.gap,
  },
  card: {
    flex: 1,
    backgroundColor: t.color.bgSoft,
    borderWidth: 1,
    borderColor: t.color.border,
    borderRadius: t.radius.md,
    padding: 8,
    alignItems: 'center',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 3,
  },
  value: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.lg,
    fontWeight: 'bold',
    color: t.color.primary,
    marginLeft: 5,
  },
  label: {
    fontFamily: FONT_INTER,
    fontWeight: 700,
    fontSize: t.fontSize.sm,
    color: t.color.textMain,
    marginBottom: 2,
    textAlign: 'center',
  },
  description: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.xxs,
    color: t.color.textMuted,
    lineHeight: 1.45,
    textAlign: 'center',
  },
});

export function SystemImpact({
  metrics,
  title = 'System Impact',
}: SystemImpactProps) {
  return (
    <View style={styles.container}>
      <SectionHeader icon="impact" title={title} />
      <View style={styles.row}>
        {metrics.map((metric, index) => (
          <View key={index} style={styles.card}>
            <View style={styles.topRow}>
              <ImpactIcon type={metric.icon} size={14} color={t.color.primary} />
              <Text style={styles.value}>{metric.value}</Text>
            </View>
            <Text style={styles.label}>{metric.label}</Text>
            <Text style={styles.description}>{metric.description}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
