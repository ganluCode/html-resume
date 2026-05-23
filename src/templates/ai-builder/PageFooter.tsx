import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { FONT_INTER } from './fonts';

const t = aiBuilderTokens;

const styles = StyleSheet.create({
  container: {
    marginTop: t.spacing.section,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  line: {
    width: 28,
    height: 1,
    backgroundColor: t.color.primaryLight,
  },
  text: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.xs,
    fontWeight: 600,
    color: t.color.primary,
    marginHorizontal: 8,
  },
});

interface PageFooterProps {
  text: string;
}

export function PageFooter({ text }: PageFooterProps) {
  return (
    <View style={styles.container}>
      <View style={styles.line} />
      <Text style={styles.text}>{text}</Text>
      <View style={styles.line} />
    </View>
  );
}
