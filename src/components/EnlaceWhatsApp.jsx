import { MessageCircle } from 'lucide-react'
import { urlWhatsApp } from '../config/sitio'

export default function EnlaceWhatsApp({ mensaje, className = '', children, ...props }) {
  return (
    <a href={urlWhatsApp(mensaje)} target="_blank" rel="noopener noreferrer" className={className} {...props}>
      <MessageCircle aria-hidden="true" size={20} strokeWidth={1.5} className="shrink-0" />
      {children}
    </a>
  )
}
