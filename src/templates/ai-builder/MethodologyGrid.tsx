import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { FONT_INTER, FONT_NOTO_SANS_SC } from './fonts';

const t = aiBuilderTokens;

export interface Method {
  title: string;
  description: string;
}

export interface MethodologyGridProps {
  methods: Method[];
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
    backgroundColor: t.color.bgCard,
    borderWidth: 1,
    borderColor: t.color.border,
    borderRadius: 12,
    padding: t.spacing.cardPadding,
  },
  cardTitle: {
    fontFamily: FONT_INTER,
    fontWeight: 700,
    fontSize: t.fontSize.md,
    color: t.color.textMain,
    marginBottom: 4,
  },
  cardDescription: {
    fontFamily: FONT_NOTO_SANS_SC,
    fontSize: t.fontSize.sm,
    color: t.color.textMuted,
    lineHeight: 1.5,
  },
});

export function MethodologyGrid({ methods }: MethodologyGridProps) {
  return (
    <View style={styles.container}>
      <View style={styles.sectionHeader}>
        <View style={styles.accentBar} />
        <Text style={styles.sectionTitle}>Engineering Methodology</Text>
      </View>

      <View style={styles.row}>
        {methods.map((method, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.cardTitle}>{method.title}</Text>
            <Text style={styles.cardDescription}>{method.description}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
