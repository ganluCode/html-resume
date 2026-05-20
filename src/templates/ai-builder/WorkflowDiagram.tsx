import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { FONT_INTER } from './fonts';
import { WorkflowStepIcon } from './icons';

const t = aiBuilderTokens;

export interface WorkflowStep {
  label: string;
  sublabel: string;
  icon: string;
}

export interface WorkflowDiagramProps {
  steps: WorkflowStep[];
  loopCaption?: string;
}

const styles = StyleSheet.create({
  // 扁平结构：方块与箭头是行的直接子元素，所有方块 flex:1 等宽
  row: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  box: {
    flex: 1,
    backgroundColor: t.color.bgCard,
    borderWidth: 1,
    borderColor: t.color.border,
    borderRadius: t.radius.sm,
    paddingVertical: 6,
    paddingHorizontal: 2,
    alignItems: 'center',
  },
  iconWrap: {
    marginBottom: 3,
  },
  boxLabel: {
    fontFamily: FONT_INTER,
    fontWeight: 700,
    fontSize: t.fontSize.xs,
    color: t.color.textMain,
    textAlign: 'center',
  },
  boxSublabel: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.xxs,
    color: t.color.textMuted,
    textAlign: 'center',
    marginTop: 1,
  },
  arrow: {
    width: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowText: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.xs,
    color: t.color.textLight,
  },
  // 反馈闭环：底部 U 形括线
  loop: {
    height: 8,
    marginTop: 4,
    marginHorizontal: 28,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: t.color.primaryLight,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  loopCaption: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.xs,
    color: t.color.textMuted,
    textAlign: 'center',
    marginTop: 3,
  },
});

export function WorkflowDiagram({
  steps,
  loopCaption = '反馈闭环 · 自动修复 · 持续优化',
}: WorkflowDiagramProps) {
  return (
    <View>
      <View style={styles.row}>
        {steps.flatMap((step, index) => {
          const box = (
            <View key={`b${index}`} style={styles.box}>
              <View style={styles.iconWrap}>
                <WorkflowStepIcon type={step.icon} size={13} color={t.color.primary} />
              </View>
              <Text style={styles.boxLabel}>{step.label}</Text>
              <Text style={styles.boxSublabel}>{step.sublabel}</Text>
            </View>
          );
          if (index === steps.length - 1) return [box];
          return [
            box,
            <View key={`a${index}`} style={styles.arrow}>
              <Text style={styles.arrowText}>→</Text>
            </View>,
          ];
        })}
      </View>

      <View style={styles.loop} />
      <Text style={styles.loopCaption}>{loopCaption}</Text>
    </View>
  );
}
