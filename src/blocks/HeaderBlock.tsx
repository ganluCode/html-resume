import { View, Text } from '@react-pdf/renderer';
import { ThemeTokens } from '../theme/tokens';
import { SectionDef } from '../data/types';

export interface BlockProps {
  section: SectionDef;
  data: unknown;
  theme: ThemeTokens;
}

interface HeaderData {
  name?: string;
  title?: string;
  email?: string;
  phone?: string;
  location?: string;
  github?: string;
  linkedin?: string;
  website?: string;
}

function asHeaderData(data: unknown): HeaderData {
  if (typeof data === 'object' && data !== null) return data as HeaderData;
  return {};
}

export function HeaderBlock({ data, theme }: BlockProps) {
  const d = asHeaderData(data);
  const { color, font, spacing, lineHeight } = theme;

  const contactItems = [
    d.email,
    d.phone,
    d.location,
    d.github,
    d.linkedin,
    d.website,
  ].filter(Boolean) as string[];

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
      {d.title && (
        <Text
          style={{
            fontFamily: font.family,
            fontSize: font.size.h2,
            color: color.muted,
            lineHeight: lineHeight.tight,
            marginTop: 4,
          }}
        >
          {d.title}
        </Text>
      )}
      {contactItems.length > 0 && (
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            marginTop: spacing.entry,
            gap: 12,
          }}
        >
          {contactItems.map((item, i) => (
            <Text
              key={i}
              style={{
                fontFamily: font.family,
                fontSize: font.size.small,
                color: color.muted,
                lineHeight: lineHeight.body,
              }}
            >
              {item}
            </Text>
          ))}
        </View>
      )}
    </View>
  );
}
