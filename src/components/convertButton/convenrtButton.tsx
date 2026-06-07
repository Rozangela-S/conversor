interface ConvertButtonProps {
  onClick: () => void;
}
export function ConvertButton({ onClick }: ConvertButtonProps) {
  return (
    <button
      type="button"
      className="h-12 w-full rounded bg-indigo-600 text-sm font-bold text-white transition hover:bg-indigo-500"
      onClick={onClick}
    >
      Converter em reais
    </button>
  )
}