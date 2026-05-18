import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { FONT_INTER } from './fonts';

const t = aiBuilderTokens;

const NODE_OUTER = 16;
const NODE_INNER = 10;
const CONNECTOR_H = 2;

export interface CareerStage {
  period: string;
  title: string;
  keywords: string[];
}

export interface CareerTimelineProps {
  stages: CareerStage[];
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
  titleGroup: {
    flexDirection: 'column',
  },
  sectionTitle: {
    fontFamily: FONT_INTER,
    fontWeight: 700,
    fontSize: t.fontSize.base,
    color: t.color.textMain,
  },
  subtitle: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.xs,
    color: t.color.textMuted,
  },
  timelineRow: {
    flexDirection: 'row',
  },
  stageCol: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
  },
  nodeArea: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: 6,
  },
  connector: {
    flex: 1,
    height: CONNECTOR_H,
    backgroundColor: t.color.primaryLight,
  },
  connectorHidden: {
    flex: 1,
    height: CONNECTOR_H,
  },
  outerRing: {
    width: NODE_OUTER,
    height: NODE_OUTER,
    borderRadius: NODE_OUTER / 2,
    backgroundColor: t.color.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerCircle: {
    width: NODE_INNER,
    height: NODE_INNER,
    borderRadius: NODE_INNER / 2,
    backgroundColor: t.color.primary,
  },
  card: {
    backgroundColor: t.color.bgCard,
    borderWidth: 1,
    borderColor: t.color.border,
    borderRadius: 12,
    padding: 7,
    width: '92%',
    alignItems: 'center',
  },
  periodText: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.xs,
    color: t.color.textMuted,
    marginBottom: 2,
    textAlign: 'center',
  },
  stageTitle: {
    fontFamily: FONT_INTER,
    fontWeight: 700,
    fontSize: t.fontSize.sm,
    color: t.color.textMain,
    marginBottom: 4,
    textAlign: 'center',
  },
  keywordsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 3,
  },
  keyword: {
    backgroundColor: t.color.tagBlueBg,
    borderWidth: 1,
    borderColor: t.color.tagBlueBorder,
    borderRadius: 20,
    paddingHorizontal: 5,
    paddingVertical: 1,
  },
  keywordText: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.xs,
    color: t.color.tagBlueText,
  },
});

export function CareerTimeline({ stages }: CareerTimelineProps) {
  const firstYear = stages[0]?.period.split(/[\s–-]/)[0] ?? '';
  const subtitle = firstYear ? `${firstYear} → Present` : '';

  return (
    <View style={styles.container}>
      <View style={styles.sectionHeader}>
        <View style={styles.accentBar} />
        <View style={styles.titleGroup}>
          <Text style={styles.sectionTitle}>Career Evolution</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
      </View>

      <View style={styles.timelineRow}>
        {stages.map((stage, index) => {
          const isFirst = index === 0;
          const isLast = index === stages.length - 1;
          return (
            <View key={index} style={styles.stageCol}>
              <View style={styles.nodeArea}>
                <View style={isFirst ? styles.connectorHidden : styles.connector} />
                <View style={styles.outerRing}>
                  <View style={styles.innerCircle} />
                </View>
                <View style={isLast ? styles.connectorHidden : styles.connector} />
              </View>

              <View style={styles.card}>
                <Text style={styles.periodText}>{stage.period}</Text>
                <Text style={styles.stageTitle}>{stage.title}</Text>
                <View style={styles.keywordsRow}>
                  {stage.keywords.map((kw, ki) => (
                    <View key={ki} style={styles.keyword}>
                      <Text style={styles.keywordText}>{kw}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}
