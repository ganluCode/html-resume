import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { SectionHeader } from './SectionHeader';
import { FONT_INTER } from './fonts';
import { CareerIcon } from './icons';

const t = aiBuilderTokens;

const NODE = 8;
const CONNECTOR_H = 2;

export interface CareerStage {
  icon: string;
  period: string;
  titleEn: string;
  titleCn: string;
  bullets: string[];
}

export interface CareerTimelineProps {
  stages: CareerStage[];
  title?: string;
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
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  stageCol: {
    flex: 1,
    flexDirection: 'column',
  },
  // 图标方块 —— 时间线上方，居中
  iconSquare: {
    width: 26,
    height: 26,
    borderRadius: t.radius.sm,
    backgroundColor: t.color.tagBlueBg,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 5,
  },
  // 时间线：连接线 + 节点
  nodeArea: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: 7,
  },
  connector: {
    flex: 1,
    height: CONNECTOR_H,
    backgroundColor: t.color.primaryLight,
  },
  node: {
    width: NODE,
    height: NODE,
    borderRadius: NODE / 2,
    backgroundColor: t.color.primary,
  },
  // 阶段内容（左对齐）
  content: {
    flexGrow: 1,
    paddingHorizontal: 6,
  },
  contentDivider: {
    borderLeftWidth: 1,
    borderLeftColor: t.color.borderSoft,
  },
  period: {
    fontFamily: FONT_INTER,
    fontWeight: 700,
    fontSize: t.fontSize.xs,
    color: t.color.primary,
    marginBottom: 2,
  },
  titleEn: {
    fontFamily: FONT_INTER,
    fontWeight: 700,
    fontSize: t.fontSize.sm,
    color: t.color.textMain,
  },
  titleCn: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.xs,
    color: t.color.textMuted,
    marginBottom: 4,
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 2,
  },
  bulletDot: {
    width: 2.5,
    height: 2.5,
    borderRadius: 1.25,
    backgroundColor: t.color.primary,
    marginTop: 3.5,
    marginRight: 4,
    flexShrink: 0,
  },
  bulletText: {
    flex: 1,
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.xxs,
    color: t.color.textSecondary,
    lineHeight: 1.45,
  },
});

export function CareerTimeline({
  stages,
  title = 'Career Evolution',
}: CareerTimelineProps) {
  return (
    <View style={styles.container}>
      <SectionHeader icon="career" title={title} />

      <View style={styles.timelineRow}>
        {stages.map((stage, index) => {
          const isFirst = index === 0;
          return (
            <View key={index} style={styles.stageCol}>
              <View style={styles.iconSquare}>
                <CareerIcon type={stage.icon} size={15} color={t.color.primary} />
              </View>

              <View style={styles.nodeArea}>
                <View style={styles.connector} />
                <View style={styles.node} />
                <View style={styles.connector} />
              </View>

              <View
                style={
                  isFirst ? styles.content : [styles.content, styles.contentDivider]
                }
              >
                <Text style={styles.period}>{stage.period}</Text>
                <Text style={styles.titleEn}>{stage.titleEn}</Text>
                <Text style={styles.titleCn}>{stage.titleCn}</Text>
                {stage.bullets.map((bullet, bi) => (
                  <View key={bi} style={styles.bulletItem}>
                    <View style={styles.bulletDot} />
                    <Text style={styles.bulletText}>{bullet}</Text>
                  </View>
                ))}
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}
