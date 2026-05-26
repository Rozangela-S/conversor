export function InputField() {
  return (
    <div className="space-y-2">
      <label
        htmlFor="amount"
        className="block text-xs font-medium uppercase text-slate-400"
      >
        Valor
      </label>

      <input
        id="amount"
        type="text"
        placeholder="100,00"
        className="h-12 w-full rounded border border-slate-800 bg-[#0f1026] px-4 text-sm text-slate-100 outline-none transition placeholder:text-slate-400 focus:border-indigo-500"
      />
    </div>
  )
}