import { ConverterForm } from "../convertForm/convertForm.js";
import { ResultBox } from "../resultBox/resultBox.js";


export function ConverterCard() {
  return (
    <section className="w-full max-w-[380px] overflow-hidden rounded-3xl border border-indigo-900/70 bg-[#171830] shadow-2xl shadow-black/30">
      <ConverterForm />
      {/* <ResultBox /> */}
    </section>
  )
}