import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { FONT_INTER } from './fonts';
import { SectionIcon } from './icons';

const t = aiBuilderTokens;

export interface SectionHeaderProps {
  /** SectionIcon 的 type：capability / project / experiments / philosophy /
   *  career / strengths / impact / methodology / education */
  icon: string;
  title: string;
  /** 可选的右侧标签，如 FeaturedProject 的 "FEATURED PROJECT" */
  rightLabel?: string;
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconSquare: {
    width: 13,
    height: 13,
    borderRadius: 3,
    backgroundColor: t.color.tagBlueBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  title: {
    fontFamily: FONT_INTER,
    fontWeight: 700,
    fontSize: t.fontSize.base,
    color: t.color.textMain,
  },
  rightLabel: {
    fontFamily: FONT_INTER,
    fontWeight: 700,
    fontSize: t.fontSize.xs,
    color: t.color.textLight,
    letterSpacing: 1,
  },
});

export function SectionHeader({ icon, title, rightLabel }: SectionHeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.left}>
        <View style={styles.iconSquare}>
          <SectionIcon type={icon} size={9} color={t.color.primary} />
        </View>
        <Text style={styles.title}>{title}</Text>
      </View>
      {rightLabel ? <Text style={styles.rightLabel}>{rightLabel}</Text> : null}
    </View>
  );
}
