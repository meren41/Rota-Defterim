export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-6 text-xs text-slate-400 sm:flex-row sm:justify-between sm:px-6">
        <p>Rota Defterim · Planın tarayıcında (LocalStorage) saklanır.</p>
        <p>
          Fotoğraflar:{' '}
          <a href="https://commons.wikimedia.org" target="_blank" rel="noreferrer" className="underline hover:text-slate-600">
            Wikimedia Commons
          </a>{' '}
          · Ücretler tahminidir.
        </p>
      </div>
    </footer>
  )
}
