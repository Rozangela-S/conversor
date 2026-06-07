interface InputFieldProps {
  label: string;
  placeholder: string;
  valuePrice: string;
  setValuePrice: (value: string) => void
}

export function InputField({ label, placeholder, valuePrice, setValuePrice }: InputFieldProps) {

  
  return (
    <div className="space-y-2">
      <label
        htmlFor="amount"
        className="block text-xs font-medium uppercase text-slate-400"
      >
        {label}
      </label>

      <input
        id="amount"
        type="number"
        placeholder={placeholder}
        value={valuePrice}
        onChange={(e) => {
          console.log('digitado:', e.target.value)
          setValuePrice(e.target.value)
        }}
        className="h-12 w-full rounded border border-slate-800 bg-[#0f1026] px-4 text-sm text-slate-100 outline-none transition placeholder:text-slate-400 focus:border-indigo-500"
      />
    </div>
  )
}