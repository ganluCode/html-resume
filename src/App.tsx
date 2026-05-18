import { PDFViewer, Document, Page, Text, View } from '@react-pdf/renderer'

export default function App() {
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
