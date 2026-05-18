import { View, Text } from '@react-pdf/renderer';
import { BlockProps } from './HeaderBlock';

function asTags(data: unknown): string[] {
  if (Array.isArray(data)) return data.filter((t) => typeof t === 'string') as string[];
  return [];
}

export function TagsBlock({ section, data, theme }: BlockProps) {
  const tags = asTags(data);
  const { color, font, spacing, lineHeight } = theme;

  return (
    <View style={{ marginBottom: spacing.section }}>
      <Text
        style={{
          fontFamily: font.family,
          fontSize: font.size.h2,
          color: color.text,
          lineHeight: lineHeight.tight,
          fontWeight: 'bold',
          marginBottom: spacing.entry,
        }}
      >
        {section.title}
      </Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.entry / 2 }}>
        {tags.map((tag, i) => (
          <View
            key={i}
            style={{
              border: 1,
              borderColor: color.accent,
              borderRadius: 3,
              paddingVertical: spacing.entry / 4,
              paddingHorizontal: spacing.entry / 2,
            }}
          >
            <Text
              style={{
                fontFamily: font.family,
                fontSize: font.size.small,
                color: color.accent,
                lineHeight: lineHeight.tight,
              }}
            >
              {tag}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}
