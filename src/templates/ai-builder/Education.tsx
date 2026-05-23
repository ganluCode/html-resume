import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { SectionHeader } from './SectionHeader';
import { FONT_INTER } from './fonts';

const t = aiBuilderTokens;

export interface EducationData {
  school: string;
  major: string;
  degree: string;
  period: string;
}

export interface EducationProps {
  education: EducationData;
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
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: t.color.bgSoft,
    borderWidth: 1,
    borderColor: t.color.border,
    borderRadius: t.radius.md,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  period: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.sm,
    color: t.color.textSecondary,
  },
  school: {
    fontFamily: FONT_INTER,
    fontWeight: 700,
    fontSize: t.fontSize.sm,
    color: t.color.primary,
  },
  major: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.sm,
    color: t.color.textSecondary,
  },
  degree: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.sm,
    color: t.color.textSecondary,
  },
});

export function Education({ education, title = 'Education' }: EducationProps) {
  return (
    <View style={styles.container}>
      <SectionHeader icon="education" title={title} />
      <View style={styles.card}>
        <Text style={styles.period}>{education.period}</Text>
        <Text style={styles.school}>{education.school}</Text>
        <Text style={styles.major}>{education.major}</Text>
        <Text style={styles.degree}>{education.degree}</Text>
      </View>
    </View>
  );
}
