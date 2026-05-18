import { PDFViewer } from '@react-pdf/renderer'
import { loadResume } from './data/loadResume'
import ValidationPanel from './components/ValidationPanel'
import { Toolbar } from './components/Toolbar'
import { registerFonts } from './theme/fonts'
import { ClassicTemplate } from './templates/classic/ClassicTemplate'
import { defaultTheme } from './theme/tokens'

registerFonts()

const result = loadResume()

export default function App() {
  if (!result.ok) {
    return <ValidationPanel errors={result.errors} />
  }

  const header = result.data['header'] as { name?: string } | undefined
  const name = header?.name

  const doc = (
    <ClassicTemplate
      sections={result.sections}
      data={result.data}
      theme={defaultTheme}
    />
  )

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <Toolbar doc={doc} name={name} />
      <PDFViewer style={{ flex: 1, width: '100%' }}>
        {doc}
      </PDFViewer>
    </div>
  )
}
