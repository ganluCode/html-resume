import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { FONT_INTER } from './fonts';

const t = aiBuilderTokens;

export interface SkillTagsProps {
  aiEngineering: string[];
  engineeringStack: string[];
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
  groupRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
    flexWrap: 'wrap',
  },
  groupLabel: {
    fontFamily: FONT_INTER,
    fontWeight: 600,
    fontSize: t.fontSize.sm,
    color: t.color.textSecondary,
    marginRight: 6,
    width: 100,
  },
  tagsWrap: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  tagBlue: {
    backgroundColor: t.color.tagBlueBg,
    borderWidth: 1,
    borderColor: t.color.tagBlueBorder,
    borderRadius: 20,
    paddingHorizontal: 7,
    paddingVertical: 2,
    marginRight: 4,
    marginBottom: 3,
  },
  tagBlueText: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.sm,
    color: t.color.tagBlueText,
  },
  tagGray: {
    backgroundColor: t.color.tagGrayBg,
    borderWidth: 1,
    borderColor: t.color.tagGrayBorder,
    borderRadius: 20,
    paddingHorizontal: 7,
    paddingVertical: 2,
    marginRight: 4,
    marginBottom: 3,
  },
  tagGrayText: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.sm,
    color: t.color.tagGrayText,
  },
});

export function SkillTags({ aiEngineering, engineeringStack }: SkillTagsProps) {
  return (
    <View style={styles.container}>
      <View style={styles.sectionHeader}>
        <View style={styles.accentBar} />
        <Text style={styles.sectionTitle}>Core Capabilities</Text>
      </View>

      <View style={styles.groupRow}>
        <Text style={styles.groupLabel}>AI Engineering</Text>
        <View style={styles.tagsWrap}>
          {aiEngineering.map((tag, index) => (
            <View key={index} style={styles.tagBlue}>
              <Text style={styles.tagBlueText}>{tag}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.groupRow}>
        <Text style={styles.groupLabel}>Engineering Stack</Text>
        <View style={styles.tagsWrap}>
          {engineeringStack.map((tag, index) => (
            <View key={index} style={styles.tagGray}>
              <Text style={styles.tagGrayText}>{tag}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}
