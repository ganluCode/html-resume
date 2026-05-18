import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { FONT_INTER, FONT_NOTO_SANS_SC } from './fonts';

const t = aiBuilderTokens;

export interface EducationData {
  school: string;
  degree: string;
  period: string;
}

export interface EducationProps {
  education: EducationData;
}

const styles = StyleSheet.create({
  container: {
    borderTopWidth: 1,
    borderTopColor: t.color.border,
    paddingTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  label: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.xs,
    color: t.color.textMuted,
    fontWeight: 600,
  },
  detail: {
    fontFamily: FONT_NOTO_SANS_SC,
    fontSize: t.fontSize.sm,
    color: t.color.textMuted,
  },
  separator: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.sm,
    color: t.color.textLight,
  },
});

export function Education({ education }: EducationProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Education</Text>
      <Text style={styles.detail}>{education.school}</Text>
      <Text style={styles.separator}>·</Text>
      <Text style={styles.detail}>{education.degree}</Text>
      <Text style={styles.separator}>·</Text>
      <Text style={styles.detail}>{education.period}</Text>
    </View>
  );
}
