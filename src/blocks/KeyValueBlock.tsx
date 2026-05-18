import { View, Text } from '@react-pdf/renderer';
import { BlockProps } from './HeaderBlock';

interface KeyValuePair {
  label: string;
  value: string;
}

function asKeyValuePairs(data: unknown): KeyValuePair[] {
  if (!Array.isArray(data)) return [];
  return data.filter(
    (item) =>
      typeof item === 'object' &&
      item !== null &&
      typeof (item as KeyValuePair).label === 'string' &&
      typeof (item as KeyValuePair).value === 'string'
  ) as KeyValuePair[];
}

export function KeyValueBlock({ section, data, theme }: BlockProps) {
  const pairs = asKeyValuePairs(data);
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
        {pairs.map((pair, i) => (
          <View key={i} style={{ flexDirection: 'row', gap: spacing.entry }}>
            <Text
              style={{
                fontFamily: font.family,
                fontSize: font.size.body,
                color: color.muted,
                lineHeight: lineHeight.body,
                flex: 1,
              }}
            >
              {pair.label}
            </Text>
            <Text
              style={{
                fontFamily: font.family,
                fontSize: font.size.body,
                color: color.text,
                lineHeight: lineHeight.body,
                flex: 2,
              }}
            >
              {pair.value}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}
