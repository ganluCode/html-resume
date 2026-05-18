import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { FONT_INTER } from './fonts';

const t = aiBuilderTokens;

const styles = StyleSheet.create({
  container: {
    marginTop: t.spacing.section,
    alignItems: 'center',
  },
  text: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.xs,
    color: t.color.textMuted,
  },
});

interface PageFooterProps {
  text: string;
}

export function PageFooter({ text }: PageFooterProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}
