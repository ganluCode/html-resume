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
    alignItems: 'flex-end',
    marginBottom: 4,
  },
  // Left — page number, "01" emphasized
  pageNumGroup: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  pageCurrent: {
    fontFamily: FONT_INTER,
    fontWeight: 700,
    fontSize: t.fontSize.lg,
    color: t.color.primary,
  },
  pageTotal: {
    fontFamily: FONT_INTER,
    fontWeight: 600,
    fontSize: t.fontSize.xs,
    color: t.color.textLight,
    marginLeft: 2,
    marginBottom: 1.5,
  },
  // Right — dot-grid icon + title
  titleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 9,
    marginRight: 5,
  },
  iconDot: {
    width: 2,
    height: 2,
    borderRadius: 1,
    backgroundColor: t.color.primary,
    margin: 0.5,
  },
  title: {
    fontFamily: FONT_INTER,
    fontWeight: 600,
    fontSize: t.fontSize.xs,
    color: t.color.textMuted,
    letterSpacing: 0.5,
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
  title?: string;
}

export function PageHeader({
  current,
  total,
  title = 'AI Workflow Engineer Resume',
}: PageHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.pageNumGroup}>
          <Text style={styles.pageCurrent}>{pad(current)}</Text>
          <Text style={styles.pageTotal}>/ {pad(total)}</Text>
        </View>
        <View style={styles.titleGroup}>
          <View style={styles.iconGrid}>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <View key={i} style={styles.iconDot} />
            ))}
          </View>
          <Text style={styles.title}>{title}</Text>
        </View>
      </View>
      <View style={styles.divider} />
    </View>
  );
}
