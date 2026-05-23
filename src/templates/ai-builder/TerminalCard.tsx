import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { FONT_JETBRAINS_MONO } from './fonts';

const t = aiBuilderTokens;

export interface TerminalCardProps {
  lines: string[];
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: t.color.terminalBg,
    borderRadius: t.radius.md,
    overflow: 'hidden',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 5,
    gap: 4,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  body: {
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  line: {
    fontFamily: FONT_JETBRAINS_MONO,
    fontSize: t.fontSize.xs,
    lineHeight: 1.6,
  },
});

function getLineColor(line: string): string {
  if (line.startsWith('$')) return t.color.terminalCommand;
  if (line.startsWith('✓') || line.startsWith('✔')) return t.color.terminalSuccess;
  return t.color.terminalDefault;
}

export function TerminalCard({ lines }: TerminalCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.topBar}>
        <View style={[styles.dot, { backgroundColor: '#ef4444' }]} />
        <View style={[styles.dot, { backgroundColor: '#f59e0b' }]} />
        <View style={[styles.dot, { backgroundColor: '#22c55e' }]} />
      </View>
      <View style={styles.body}>
        {lines.map((line, index) => (
          <Text key={index} style={[styles.line, { color: getLineColor(line) }]}>
            {line}
          </Text>
        ))}
      </View>
    </View>
  );
}
