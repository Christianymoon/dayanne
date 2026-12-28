// Marca visible para la información que falta confirmar.
export default function Pendiente({ children }) {
  return (
    <span className="inline-block border border-dashed border-current px-2 py-0.5 text-base font-normal italic">
      {children}
    </span>
  )
}
