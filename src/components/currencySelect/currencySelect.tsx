type Currency = 'usd' | 'eur' | 'gbp' | 'ars' | 'btc'

interface CurrencySelectProps {
  type: Currency;
  setType: (type: Currency) => void;}

export function CurrencySelect({ type, setType,}: 
  CurrencySelectProps) {

  
  return (
    <div className="space-y-2">
      <label
        htmlFor="currency"
        className="block text-xs font-medium uppercase text-slate-400"
      >
        Moeda
      </label>

      <div className="relative">
        <select
          id="currency"
          defaultValue="usd"
          value={type}
          onChange={(e) => setType(e.target.value as Currency)}
          className="h-12 w-full appearance-none rounded border border-slate-800 bg-[#0f1026] px-4 text-sm text-slate-100 outline-none transition focus:border-indigo-500"
        >
          <option value="usd">Dólar americano</option>
          <option value="eur">Euro</option>
          <option value="gbp">Libra esterlina</option>
          <option value="ars">Peso argentino</option>
          <option value="btc">Bitcoin</option>
        </select>

        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
         ⌄
        </span>
      </div>
    </div>
  )
}