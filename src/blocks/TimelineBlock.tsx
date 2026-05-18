import { View, Text } from '@react-pdf/renderer';
import { BlockProps } from './HeaderBlock';

interface TimelineEntry {
  title?: string;
  subtitle?: string;
  dateRange?: string;
  date_range?: string;
  location?: string;
  points?: string[];
  bullets?: string[];
  description?: string;
}

function asEntries(data: unknown): TimelineEntry[] {
  if (Array.isArray(data)) return data.filter((e) => typeof e === 'object' && e !== null) as TimelineEntry[];
  return [];
}

export function TimelineBlock({ section, data, theme }: BlockProps) {
  const entries = asEntries(data);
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
      {entries.map((entry, i) => {
        const date = entry.dateRange ?? entry.date_range ?? '';
        const bullets = entry.points ?? entry.bullets ?? [];

        return (
          <View key={i} wrap={false} style={{ marginBottom: spacing.entry }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Text
                style={{
                  fontFamily: font.family,
                  fontSize: font.size.body,
                  color: color.text,
                  fontWeight: 'bold',
                  lineHeight: lineHeight.tight,
                  flex: 1,
                }}
              >
                {entry.title ?? ''}
              </Text>
              {date && (
                <Text
                  style={{
                    fontFamily: font.family,
                    fontSize: font.size.small,
                    color: color.muted,
                    lineHeight: lineHeight.tight,
                  }}
                >
                  {date}
                </Text>
              )}
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              {entry.subtitle && (
                <Text
                  style={{
                    fontFamily: font.family,
                    fontSize: font.size.body,
                    color: color.muted,
                    lineHeight: lineHeight.tight,
                    flex: 1,
                  }}
                >
                  {entry.subtitle}
                </Text>
              )}
              {entry.location && (
                <Text
                  style={{
                    fontFamily: font.family,
                    fontSize: font.size.small,
                    color: color.muted,
                    lineHeight: lineHeight.tight,
                  }}
                >
                  {entry.location}
                </Text>
              )}
            </View>
            {entry.description && (
              <Text
                style={{
                  fontFamily: font.family,
                  fontSize: font.size.body,
                  color: color.text,
                  lineHeight: lineHeight.body,
                  marginTop: 4,
                }}
              >
                {entry.description}
              </Text>
            )}
            {bullets.map((point, j) => (
              <View key={j} style={{ flexDirection: 'row', marginTop: 2 }}>
                <Text
                  style={{
                    fontFamily: font.family,
                    fontSize: font.size.body,
                    color: color.text,
                    lineHeight: lineHeight.body,
                    marginRight: 4,
                  }}
                >
                  •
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
                  {point}
                </Text>
              </View>
            ))}
          </View>
        );
      })}
    </View>
  );
}
