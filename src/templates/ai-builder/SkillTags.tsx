import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { SectionHeader } from './SectionHeader';
import { FONT_INTER } from './fonts';

const t = aiBuilderTokens;

export interface SkillTagsProps {
  aiEngineering: string[];
  engineeringStack: string[];
  title?: string;
  aiLabel?: string;
  stackLabel?: string;
}

const styles = StyleSheet.create({
  container: {
    marginBottom: t.spacing.section,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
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
  // Two side-by-side groups
  columns: {
    flexDirection: 'row',
  },
  leftCol: {
    flex: 1.15,
  },
  rightCol: {
    flex: 1,
  },
  vDivider: {
    width: 1,
    backgroundColor: t.color.border,
    marginHorizontal: t.spacing.gap,
  },
  groupHeader: {
    fontFamily: FONT_INTER,
    fontWeight: 700,
    fontSize: t.fontSize.sm,
    color: t.color.primary,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  tagsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  // 统一标签样式：浅灰底 + 黑字
  tag: {
    backgroundColor: t.color.tagGrayBg,
    borderWidth: 1,
    borderColor: t.color.tagGrayBorder,
    borderRadius: 20,
    paddingHorizontal: 6,
    paddingVertical: 1.5,
    marginRight: 3,
    marginBottom: 3,
  },
  tagText: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.xs,
    color: t.color.textMain,
  },
});

export function SkillTags({
  aiEngineering,
  engineeringStack,
  title = 'Core Capabilities',
  aiLabel = 'AI Engineering',
  stackLabel = 'Engineering Stack',
}: SkillTagsProps) {
  return (
    <View style={styles.container}>
      <SectionHeader icon="capability" title={title} />

      <View style={styles.columns}>
        {/* Left — AI Engineering */}
        <View style={styles.leftCol}>
          <Text style={styles.groupHeader}>{aiLabel}</Text>
          <View style={styles.tagsWrap}>
            {aiEngineering.map((tag, index) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.vDivider} />

        {/* Right — Engineering Stack */}
        <View style={styles.rightCol}>
          <Text style={styles.groupHeader}>{stackLabel}</Text>
          <View style={styles.tagsWrap}>
            {engineeringStack.map((tag, index) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}
