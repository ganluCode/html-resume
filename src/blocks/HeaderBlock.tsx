import { View, Text } from '@react-pdf/renderer';
import { ThemeTokens } from '../theme/tokens';
import { SectionDef } from '../data/types';

export interface BlockProps {
  section: SectionDef;
  data: unknown;
  theme: ThemeTokens;
}

interface ContactItem {
  label?: string;
  value: string;
  url?: string;
}

interface HeaderData {
  name?: string;
  headline?: string;
  photo?: string;
  contacts?: ContactItem[];
}

function asHeaderData(data: unknown): HeaderData {
  if (typeof data === 'object' && data !== null) return data as HeaderData;
  return {};
}

export function HeaderBlock({ data, theme }: BlockProps) {
  const d = asHeaderData(data);
  const { color, font, spacing, lineHeight } = theme;
  const contacts = d.contacts ?? [];

  return (
    <View style={{ marginBottom: spacing.section }}>
      {d.name && (
        <Text
          style={{
            fontFamily: font.family,
            fontSize: font.size.h1,
            color: color.text,
            lineHeight: lineHeight.tight,
            fontWeight: 'bold',
          }}
        >
          {d.name}
        </Text>
      )}
      {d.headline && (
        <Text
          style={{
            fontFamily: font.family,
            fontSize: font.size.h2,
            color: color.muted,
            lineHeight: lineHeight.tight,
            marginTop: spacing.entry / 2,
          }}
        >
          {d.headline}
        </Text>
      )}
      {contacts.length > 0 && (
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            marginTop: spacing.entry,
          }}
        >
          {contacts.map((item, i) => (
            <Text
              key={i}
              style={{
                fontFamily: font.family,
                fontSize: font.size.small,
                color: color.muted,
                lineHeight: lineHeight.body,
                marginRight: spacing.entry,
              }}
            >
              {item.value}
            </Text>
          ))}
        </View>
      )}
    </View>
  );
}
