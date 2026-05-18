import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { FONT_INTER } from './fonts';

const t = aiBuilderTokens;

export interface WorkflowDiagramProps {
  steps: string[];
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'nowrap',
  },
  node: {
    backgroundColor: t.color.tagBlueBg,
    borderWidth: 1,
    borderColor: t.color.tagBlueBorder,
    borderRadius: t.radius.sm,
    paddingHorizontal: 5,
    paddingVertical: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nodeText: {
    fontFamily: FONT_INTER,
    fontWeight: 600,
    fontSize: t.fontSize.xs,
    color: t.color.tagBlueText,
  },
  connector: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 2,
  },
  dash: {
    width: 2.5,
    height: 1,
    backgroundColor: t.color.tagBlueBorder,
    marginRight: 1.5,
  },
});

function Connector() {
  return (
    <View style={styles.connector}>
      {[0, 1, 2, 3].map((i) => (
        <View key={i} style={styles.dash} />
      ))}
    </View>
  );
}

export function WorkflowDiagram({ steps }: WorkflowDiagramProps) {
  return (
    <View style={styles.container}>
      {steps.map((step, index) => (
        <View key={index} style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={styles.node}>
            <Text style={styles.nodeText}>{step}</Text>
          </View>
          {index < steps.length - 1 && <Connector />}
        </View>
      ))}
    </View>
  );
}
