import { View, Text } from '@react-pdf/renderer';
import { BlockProps } from './HeaderBlock';

function asBullets(data: unknown): string[] {
  if (Array.isArray(data)) return data.filter((item) => typeof item === 'string') as string[];
  return [];
}

export function BulletListBlock({ section, data, theme }: BlockProps) {
  const items = asBullets(data);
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
      <View style={{ flexDirection: 'column', gap: spacing.entry / 2 }}>
        {items.map((item, i) => (
          <View key={i} style={{ flexDirection: 'row', paddingLeft: spacing.entry }}>
            <Text
              style={{
                fontFamily: font.family,
                fontSize: font.size.body,
                color: color.text,
                lineHeight: lineHeight.body,
                marginRight: spacing.entry / 2,
              }}
            >
              {'•'}
            </Text>
            <Text
              style={{
                fontFamily: font.family,
                fontSize: font.size.body,
                color: color.text,
                lineHeight: lineHeight.body,
                flex: 1,
              }}
            >
              {item}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}
