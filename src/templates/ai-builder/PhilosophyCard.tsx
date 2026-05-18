import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { FONT_INTER, FONT_NOTO_SANS_SC } from './fonts';

const t = aiBuilderTokens;

export interface PhilosophyCardProps {
  lines: string[];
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
    backgroundColor: t.color.tagBlueBg,
    borderWidth: 1,
    borderColor: t.color.tagBlueBorder,
    borderRadius: t.radius.lg,
    padding: t.spacing.cardPadding,
    flexDirection: 'row',
  },
  leftAccent: {
    width: 3,
    backgroundColor: t.color.primary,
    borderRadius: 2,
    marginRight: 10,
  },
  linesContainer: {
    flex: 1,
  },
  line: {
    fontFamily: FONT_NOTO_SANS_SC,
    fontSize: t.fontSize.md,
    color: t.color.tagBlueText,
    lineHeight: 1.6,
  },
});

export function PhilosophyCard({ lines }: PhilosophyCardProps) {
  return (
    <View style={styles.container}>
      <View style={styles.sectionHeader}>
        <View style={styles.accentBar} />
        <Text style={styles.sectionTitle}>Engineering Philosophy</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.leftAccent} />
        <View style={styles.linesContainer}>
          {lines.map((line, index) => (
            <Text key={index} style={styles.line}>
              {line}
            </Text>
          ))}
        </View>
      </View>
    </View>
  );
}
