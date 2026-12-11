import { useCallback, useMemo, useRef, useState } from 'react'
import { PlannerContext } from './plannerContext.js'
import useStops from '../hooks/useStops.js'

/**
 * Uygulama genelindeki durum: duraklar (CRUD), ekle/düzenle penceresi,
 * silme onayı ve bildirimler.
 */
export default function PlannerProvider({ children }) {
  const store = useStops()
  const [editor, setEditor] = useState(null) // { mode: 'add' | 'edit', initial }
  const [pendingDelete, setPendingDelete] = useState(null)
  const [toast, setToast] = useState(null)
  const [lastDate, setLastDate] = useState('')
  const toastTimer = useRef()

  const notify = useCallback((message, action) => {
    clearTimeout(toastTimer.current)
    setToast({ id: Date.now(), message, action })
    toastTimer.current = setTimeout(() => setToast(null), 4000)
  }, [])

  const value = useMemo(
    () => ({
      ...store,
      lastDate,
      editor,
      pendingDelete,
      toast,
      /** Yeni durak penceresini açar; katalogdan gelen bilgiler `prefill` ile doldurulur */
      openAdd: (prefill = {}) => setEditor({ mode: 'add', initial: prefill }),
      openEdit: (stop) => setEditor({ mode: 'edit', initial: stop }),
      closeEditor: () => setEditor(null),
      saveEditor: (values) => {
        if (editor?.mode === 'edit') {
          store.updateStop(editor.initial.id, values)
          notify(`"${values.place}" güncellendi`)
        } else {
          store.addStop(values)
          notify(`"${values.place}" planına eklendi`, { label: 'Planı gör', to: '/plan' })
        }
        setLastDate(values.date)
        setEditor(null)
      },
      askDelete: (stop) => setPendingDelete(stop),
      cancelDelete: () => setPendingDelete(null),
      confirmDelete: () => {
        store.deleteStop(pendingDelete.id)
        notify(`"${pendingDelete.place}" plandan çıkarıldı`)
        setPendingDelete(null)
      },
      dismissToast: () => setToast(null),
    }),
    [store, lastDate, editor, pendingDelete, toast, notify],
  )

  return <PlannerContext.Provider value={value}>{children}</PlannerContext.Provider>
}
