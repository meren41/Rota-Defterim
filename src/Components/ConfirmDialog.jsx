import { Trash2 } from 'lucide-react'
import Modal from './Modal.jsx'
import { usePlanner } from '../context/plannerContext.js'

export default function ConfirmDialog() {
  const { pendingDelete, cancelDelete, confirmDelete } = usePlanner()

  return (
    <Modal open={Boolean(pendingDelete)} onClose={cancelDelete} labelledBy="confirm-title" size="max-w-sm">
      <div className="p-6 text-center">
        <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full bg-red-50 text-red-600">
          <Trash2 className="h-6 w-6" />
        </div>
        <h2 id="confirm-title" className="text-lg font-bold">
          Durak silinsin mi?
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          <span className="font-semibold text-slate-700">{pendingDelete?.place}</span> planından kaldırılacak.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-2">
          <button onClick={cancelDelete} className="btn-ghost">
            Vazgeç
          </button>
          <button onClick={confirmDelete} className="btn bg-red-600 text-white hover:bg-red-700" autoFocus>
            Sil
          </button>
        </div>
      </div>
    </Modal>
  )
}
