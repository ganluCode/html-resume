import type { ValidationError } from '../data/types'

interface Props {
  errors: ValidationError[]
}

export default function ValidationPanel({ errors }: Props) {
  if (errors.length === 0) return null

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>校验失败</h2>
      <ul style={styles.list}>
        {errors.map((err, i) => (
          <li key={i} style={styles.item}>
            <span style={styles.file}>{err.file}</span>
            {err.path && <span style={styles.path}>{err.path}</span>}
            <span style={styles.message}>{err.message}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

const styles = {
  container: {
    margin: '2rem auto',
    maxWidth: 720,
    padding: '1.5rem',
    border: '1px solid #f5c6cb',
    borderRadius: 6,
    backgroundColor: '#fff5f5',
    fontFamily: 'sans-serif',
  },
  title: {
    margin: '0 0 1rem',
    fontSize: '1.1rem',
    color: '#c0392b',
  },
  list: {
    listStyle: 'none',
    margin: 0,
    padding: 0,
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.75rem',
  },
  item: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.2rem',
    padding: '0.75rem',
    background: '#fff',
    borderRadius: 4,
    border: '1px solid #f5c6cb',
  },
  file: {
    fontSize: '0.75rem',
    fontWeight: 600 as const,
    color: '#666',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.04em',
  },
  path: {
    fontSize: '0.85rem',
    fontFamily: 'monospace',
    color: '#c0392b',
  },
  message: {
    fontSize: '0.9rem',
    color: '#333',
  },
}
