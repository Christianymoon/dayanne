import isotipo from '../assets/marca/isotipo.svg'

// Ocupa el lugar de la foto en los productos que no tienen.
export default function Placeholder({ className = '' }) {
  return (
    <div className={`flex w-full items-center justify-center bg-arena p-4 ${className}`}>
      <img src={isotipo} alt="" className="w-1/4 max-w-28 min-w-12" />
    </div>
  )
}
