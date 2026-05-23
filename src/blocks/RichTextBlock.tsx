import { View, Text } from '@react-pdf/renderer';
import { BlockProps } from './HeaderBlock';

function asParagraphs(data: unknown): string[] {
  if (Array.isArray(data)) return data.filter((p) => typeof p === 'string') as string[];
  if (typeof data === 'string' && data.length > 0) return [data];
  return [];
}

export function RichTextBlock({ section, data, theme }: BlockProps) {
  const paragraphs = asParagraphs(data);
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
      {paragraphs.map((p, i) => (
        <Text
          key={i}
          style={{
            fontFamily: font.family,
            fontSize: font.size.body,
            color: color.text,
            lineHeight: lineHeight.body,
            marginTop: i > 0 ? spacing.entry : 0,
          }}
        >
          {p}
        </Text>
      ))}
    </View>
  );
}
