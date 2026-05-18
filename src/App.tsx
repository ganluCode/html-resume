import { PDFViewer, Document, Page, Text, View } from '@react-pdf/renderer'
import { loadResume } from './data/loadResume'
import ValidationPanel from './components/ValidationPanel'

const result = loadResume()

export default function App() {
  if (!result.ok) {
    return <ValidationPanel errors={result.errors} />
  }

  return (
    <PDFViewer style={{ width: '100vw', height: '100vh' }}>
      <Document>
        <Page size="A4">
          <View
            style={{
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text>html-resume</Text>
          </View>
        </Page>
      </Document>
    </PDFViewer>
  )
}
