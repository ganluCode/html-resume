import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { SectionHeader } from './SectionHeader';
import { FONT_INTER } from './fonts';
import { MethodIcon } from './icons';

const t = aiBuilderTokens;

export interface Method {
  icon: string;
  title: string;
  description: string;
}

export interface MethodologyGridProps {
  methods: Method[];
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
  row: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  card: {
    flex: 1,
    backgroundColor: t.color.bgSoft,
    borderWidth: 1,
    borderColor: t.color.border,
    borderRadius: t.radius.md,
    padding: 8,
    alignItems: 'center',
  },
  iconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: t.color.tagBlueBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  cardTitle: {
    fontFamily: FONT_INTER,
    fontWeight: 700,
    fontSize: t.fontSize.sm,
    color: t.color.textMain,
    marginBottom: 3,
    textAlign: 'center',
  },
  cardDescription: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.xxs,
    color: t.color.textMuted,
    lineHeight: 1.5,
    textAlign: 'center',
  },
  arrow: {
    width: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowText: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.sm,
    color: t.color.textLight,
  },
});

export function MethodologyGrid({
  methods,
  title = 'Engineering Methodology',
}: MethodologyGridProps) {
  return (
    <View style={styles.container}>
      <SectionHeader icon="methodology" title={title} />

      <View style={styles.row}>
        {methods.flatMap((method, index) => {
          const card = (
            <View key={`m${index}`} style={styles.card}>
              <View style={styles.iconCircle}>
                <MethodIcon type={method.icon} size={13} color={t.color.primary} />
              </View>
              <Text style={styles.cardTitle}>{method.title}</Text>
              <Text style={styles.cardDescription}>{method.description}</Text>
            </View>
          );
          if (index === methods.length - 1) return [card];
          return [
            card,
            <View key={`a${index}`} style={styles.arrow}>
              <Text style={styles.arrowText}>→</Text>
            </View>,
          ];
        })}
      </View>
    </View>
  );
}
