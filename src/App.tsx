import { PDFViewer } from '@react-pdf/renderer'
import { loadResume } from './data/loadResume'
import ValidationPanel from './components/ValidationPanel'
import { registerFonts } from './theme/fonts'
import { ClassicTemplate } from './templates/classic/ClassicTemplate'
import { defaultTheme } from './theme/tokens'

registerFonts()

const result = loadResume()

export default function App() {
  if (!result.ok) {
    return <ValidationPanel errors={result.errors} />
  }

  return (
    <PDFViewer style={{ width: '100vw', height: '100vh' }}>
      <ClassicTemplate
        sections={result.sections}
        data={result.data}
        theme={defaultTheme}
      />
    </PDFViewer>
  )
}
