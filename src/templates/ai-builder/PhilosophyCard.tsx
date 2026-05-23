import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { SectionHeader } from './SectionHeader';
import { FONT_INTER } from './fonts';

const t = aiBuilderTokens;

export interface PhilosophyCardProps {
  lines: string[];
  title?: string;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    flex: 1,
    backgroundColor: t.color.bgSoft,
    borderWidth: 1,
    borderColor: t.color.border,
    borderRadius: t.radius.md,
    padding: 8,
  },
  openQuote: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.lg,
    fontWeight: 700,
    color: t.color.primaryLight,
    lineHeight: 1,
  },
  closeQuote: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.lg,
    fontWeight: 700,
    color: t.color.primaryLight,
    lineHeight: 1,
    alignSelf: 'flex-end',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  bullet: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: t.color.primary,
    marginTop: 4,
    marginRight: 5,
    flexShrink: 0,
  },
  itemText: {
    flex: 1,
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.xxs,
    color: t.color.textSecondary,
    lineHeight: 1.5,
  },
});

export function PhilosophyCard({
  lines,
  title = 'Engineering Philosophy',
}: PhilosophyCardProps) {
  return (
    <View style={styles.container}>
      <SectionHeader icon="philosophy" title={title} />

      <View style={styles.card}>
        <Text style={styles.openQuote}>“</Text>
        {lines.map((line, index) => (
          <View key={index} style={styles.item}>
            <View style={styles.bullet} />
            <Text style={styles.itemText}>{line}</Text>
          </View>
        ))}
        <Text style={styles.closeQuote}>”</Text>
      </View>
    </View>
  );
}
