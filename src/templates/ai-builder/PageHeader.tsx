import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { FONT_INTER } from './fonts';

const t = aiBuilderTokens;

const styles = StyleSheet.create({
  container: {
    marginBottom: t.spacing.section,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: {
    fontFamily: FONT_INTER,
    fontWeight: 600,
    fontSize: t.fontSize.sm,
    color: t.color.textSecondary,
    letterSpacing: 0.5,
  },
  pageNum: {
    fontFamily: FONT_INTER,
    fontWeight: 600,
    fontSize: t.fontSize.sm,
    color: t.color.primary,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: t.color.border,
    borderBottomStyle: 'solid',
  },
});

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

interface PageHeaderProps {
  current: number;
  total: number;
}

export function PageHeader({ current, total }: PageHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.title}>AI Workflow Engineer Resume</Text>
        <Text style={styles.pageNum}>
          {pad(current)} / {pad(total)}
        </Text>
      </View>
      <View style={styles.divider} />
    </View>
  );
}
