import { View, Text, StyleSheet, Svg, Circle, Path } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { SectionHeader } from './SectionHeader';
import { FONT_INTER } from './fonts';
import { StrengthIcon } from './icons';

const t = aiBuilderTokens;

export interface StrengthItem {
  name: string;
  /** 熟练度 0–10 的整数，映射为 5 个圆点（支持半点） */
  score: number;
}

export interface StrengthGroup {
  icon: string;
  title: string;
  items: StrengthItem[];
}

export interface StrengthMatrixProps {
  strengths: StrengthGroup[];
  title?: string;
}

const DOT = 5;

/** 单个圆点：full=实心 / half=左半实心 / empty=浅色 */
function Dot({ kind }: { kind: 'full' | 'half' | 'empty' }) {
  return (
    <Svg width={DOT} height={DOT} viewBox="0 0 10 10" style={{ marginLeft: 1.3 }}>
      <Circle
        cx={5}
        cy={5}
        r={4}
        fill={kind === 'full' ? t.color.primary : t.color.primaryLight}
      />
      {kind === 'half' && <Path d="M5 1 A4 4 0 0 0 5 9 Z" fill={t.color.primary} />}
    </Svg>
  );
}

/** 0–10 分 → 5 个圆点。每点 2 分，奇数分得半点。 */
function RatingDots({ score }: { score: number }) {
  const s = Math.max(0, Math.min(10, Math.round(score)));
  const full = Math.floor(s / 2);
  const half = s % 2;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      {[0, 1, 2, 3, 4].map((i) => {
        let kind: 'full' | 'half' | 'empty' = 'empty';
        if (i < full) kind = 'full';
        else if (i === full && half) kind = 'half';
        return <Dot key={i} kind={kind} />;
      })}
    </View>
  );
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
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  cardIcon: {
    marginRight: 4,
  },
  cardTitle: {
    fontFamily: FONT_INTER,
    fontWeight: 700,
    fontSize: t.fontSize.sm,
    color: t.color.textMain,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 3,
  },
  itemName: {
    flex: 1,
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.xxs,
    color: t.color.textSecondary,
    marginRight: 4,
  },
});

export function StrengthMatrix({
  strengths,
  title = 'Engineering Strengths',
}: StrengthMatrixProps) {
  return (
    <View style={styles.container}>
      <SectionHeader icon="strengths" title={title} />

      <View style={styles.row}>
        {strengths.map((group, gi) => (
          <View key={gi} style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.cardIcon}>
                <StrengthIcon type={group.icon} size={13} color={t.color.primary} />
              </View>
              <Text style={styles.cardTitle}>{group.title}</Text>
            </View>
            {group.items.map((item, ii) => (
              <View key={ii} style={styles.itemRow}>
                <Text style={styles.itemName}>{item.name}</Text>
                <RatingDots score={item.score} />
              </View>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}
