import isotipo from '../assets/marca/isotipo.svg'

// Espacio reservado para una imagen que todavía falta.
export default function Placeholder({ titulo, detalle, className = '' }) {
  return (
    <div
      className={`flex w-full flex-col items-center justify-center gap-3 bg-arena p-4 text-center text-grafito ${className}`}
    >
      <img src={isotipo} alt="" className="w-1/4 max-w-28 min-w-12" />
      <p className="text-base leading-snug font-normal italic">
        {titulo}
        <span className="block">{detalle}</span>
      </p>
    </div>
  )
}
