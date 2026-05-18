import { View, Text } from '@react-pdf/renderer';
import { BlockProps } from './HeaderBlock';

interface RatedItem {
  name: string;
  rating: number | string;
}

function asRatedItems(data: unknown): RatedItem[] {
  if (!Array.isArray(data)) return [];
  return data.filter(
    (item) =>
      typeof item === 'object' &&
      item !== null &&
      typeof (item as RatedItem).name === 'string' &&
      ((item as RatedItem).rating !== undefined)
  ) as RatedItem[];
}

const MAX_DOTS = 5;

function renderDots(rating: number, color: { accent: string; line: string }, size: number) {
  const filled = Math.min(Math.max(Math.round(rating), 0), MAX_DOTS);
  return (
    <View style={{ flexDirection: 'row', gap: size / 4 }}>
      {Array.from({ length: MAX_DOTS }).map((_, i) => (
        <View
          key={i}
          style={{
            width: size / 2,
            height: size / 2,
            borderRadius: size / 4,
            backgroundColor: i < filled ? color.accent : color.line,
          }}
        />
      ))}
    </View>
  );
}

export function RatedListBlock({ section, data, theme }: BlockProps) {
  const items = asRatedItems(data);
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
          <View key={i} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text
              style={{
                fontFamily: font.family,
                fontSize: font.size.body,
                color: color.text,
                lineHeight: lineHeight.body,
              }}
            >
              {item.name}
            </Text>
            {typeof item.rating === 'number'
              ? renderDots(item.rating, color, font.size.body)
              : (
                <Text
                  style={{
                    fontFamily: font.family,
                    fontSize: font.size.small,
                    color: color.muted,
                    lineHeight: lineHeight.tight,
                  }}
                >
                  {item.rating}
                </Text>
              )}
          </View>
        ))}
      </View>
    </View>
  );
}
