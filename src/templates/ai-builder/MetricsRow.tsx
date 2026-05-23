import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { FONT_INTER } from './fonts';
import { MetricIcon } from './icons';

const t = aiBuilderTokens;

export interface Metric {
  value: string;
  label: string;
  icon: string;
}

export interface MetricsRowProps {
  metrics: Metric[];
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: t.spacing.gap,
  },
  card: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: t.color.bgSoft,
    borderWidth: 1,
    borderColor: t.color.border,
    borderRadius: t.radius.md,
    paddingVertical: 5,
    paddingHorizontal: 6,
    gap: 4,
  },
  textCol: {
    flex: 1,
    flexDirection: 'column',
  },
  value: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.lg,
    fontWeight: 'bold',
    color: t.color.primary,
  },
  // 长文本数值（英文短语等）自动缩小，避免显大、换行
  valueSmall: {
    fontSize: t.fontSize.xs,
  },
  label: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.xs,
    color: t.color.textMuted,
    marginTop: 1,
  },
});

export function MetricsRow({ metrics }: MetricsRowProps) {
  return (
    <View style={styles.row}>
      {metrics.map((metric, index) => {
        const longValue = metric.value.length > 6 || /\s/.test(metric.value);
        return (
          <View key={index} style={styles.card}>
            <MetricIcon type={metric.icon} size={14} color={t.color.primary} />
            <View style={styles.textCol}>
              <Text style={longValue ? [styles.value, styles.valueSmall] : styles.value}>
                {metric.value}
              </Text>
              <Text style={styles.label}>{metric.label}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}
