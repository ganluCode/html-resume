import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { FONT_INTER, FONT_NOTO_SANS_SC } from './fonts';
import { ContactIcon } from './icons';

const t = aiBuilderTokens;

interface Contact {
  type: string;
  label: string;
  value: string;
}

export interface ResumeHeaderProps {
  nameCn: string;
  nameEn: string;
  title: string;
  subtitle: string;
  summary: string;
  contacts: Contact[];
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: t.spacing.section,
  },
  leftColumn: {
    flex: 1,
    paddingRight: t.spacing.gap,
  },
  rightColumn: {
    width: 155,
    justifyContent: 'center',
    borderLeftWidth: 1,
    borderLeftColor: t.color.border,
    borderLeftStyle: 'solid',
    paddingLeft: t.spacing.gap,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 5,
  },
  nameCn: {
    fontFamily: FONT_NOTO_SANS_SC,
    fontWeight: 700,
    fontSize: t.fontSize.xxl,
    color: t.color.textMain,
  },
  nameEn: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.lg,
    color: t.color.textMuted,
    marginLeft: 8,
    marginBottom: 3,
  },
  titleText: {
    fontFamily: FONT_INTER,
    fontWeight: 600,
    fontSize: t.fontSize.lg,
    color: t.color.primary,
    marginBottom: 3,
  },
  subtitleText: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.md,
    color: t.color.textMuted,
    marginBottom: 3,
  },
  summaryText: {
    fontFamily: FONT_NOTO_SANS_SC,
    fontSize: t.fontSize.md,
    color: t.color.textMuted,
    lineHeight: 1.5,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  contactIconWrap: {
    width: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  contactValue: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.sm,
    color: t.color.textSecondary,
    flex: 1,
  },
  contactValuePhone: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.sm,
    color: t.color.textLight,
    flex: 1,
  },
});

export function ResumeHeader({
  nameCn,
  nameEn,
  title,
  subtitle,
  summary,
  contacts,
}: ResumeHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.leftColumn}>
        <View style={styles.nameRow}>
          <Text style={styles.nameCn}>{nameCn}</Text>
          {nameEn ? <Text style={styles.nameEn}>{nameEn}</Text> : null}
        </View>
        <Text style={styles.titleText}>{title}</Text>
        <Text style={styles.subtitleText}>{subtitle}</Text>
        <Text style={styles.summaryText}>{summary}</Text>
      </View>
      <View style={styles.rightColumn}>
        {contacts.map((contact, index) => (
          <View key={index} style={styles.contactItem}>
            <View style={styles.contactIconWrap}>
              <ContactIcon type={contact.type} size={11} color={t.color.textMain} />
            </View>
            <Text
              style={
                contact.type === 'phone'
                  ? styles.contactValuePhone
                  : styles.contactValue
              }
            >
              {contact.value}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}
