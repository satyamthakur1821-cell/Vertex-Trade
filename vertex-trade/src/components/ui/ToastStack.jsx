import { CheckCircle, X, Info } from 'lucide-react'

export default function ToastStack({ toasts }) {
  return (
    <div style={{
      position: 'fixed', top: 20, right: 20, zIndex: 9999,
      display: 'flex', flexDirection: 'column', gap: 8, pointerEvents: 'none',
    }}>
      {toasts.map(t => {
        const col =
          t.type === 'success' ? '#00d4aa' :
          t.type === 'error'   ? '#ef4444' : '#818cf8'
        const Icon =
          t.type === 'success' ? CheckCircle :
          t.type === 'error'   ? X : Info

        return (
          <div
            key={t.id}
            className="animate-toast-in"
            style={{
              background: `${col}14`,
              border: `1px solid ${col}55`,
              color: col,
              padding: '10px 16px',
              borderRadius: 12,
              backdropFilter: 'blur(16px)',
              fontSize: 13,
              fontWeight: 600,
              boxShadow: `0 4px 24px ${col}22`,
              display: 'flex',
              alignItems: 'center',
              gap: 9,
              minWidth: 220,
            }}
          >
            <Icon size={14} />
            {t.msg}
          </div>
        )
      })}
    </div>
  )
}
