import { useState } from 'react'
import { ImageOff, MapPin } from 'lucide-react'

/**
 * Fotoğrafı yüklenirken iskelet, yüklenemezse renkli bir yer tutucu gösterir.
 */
function Inner({ src, alt, className, imgClassName, iconClass }) {
  const [status, setStatus] = useState(src ? 'loading' : 'none')

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-brand-100 to-brand-200 ${className}`}>
      {status !== 'none' && status !== 'error' && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          ref={(el) => {
            // Önbellekten gelen fotoğraf, React onLoad'u bağlamadan yüklenmiş olabilir
            if (el?.complete && el.naturalWidth > 0) setStatus((s) => (s === 'loading' ? 'ok' : s))
          }}
          onLoad={() => setStatus('ok')}
          onError={() => setStatus('error')}
          className={`h-full w-full object-cover transition duration-500 ${imgClassName} ${status === 'ok' ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
      {status === 'loading' && <div className="absolute inset-0 animate-pulse bg-slate-200" />}
      {(status === 'none' || status === 'error') && (
        <div className="absolute inset-0 grid place-items-center text-brand-600/70">
          {status === 'error' ? <ImageOff className={iconClass} /> : <MapPin className={iconClass} />}
        </div>
      )}
    </div>
  )
}

export default function PlaceImage({ src, alt = '', className = '', imgClassName = '', iconClass = 'h-6 w-6' }) {
  // Fotoğraf değişince yükleme durumunu sıfırlamak için key kullanılır
  return <Inner key={src || 'none'} {...{ src, alt, className, imgClassName, iconClass }} />
}
