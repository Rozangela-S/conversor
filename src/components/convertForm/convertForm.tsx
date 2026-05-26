import { ConvertButton } from '../convertButton/convenrtButton'
import { CurrencySelect } from '../currencySelect/currencySelect'
import { InputField } from '../inputField/inputField'


export function ConverterForm() {
  return (
    <form className="space-y-5 p-10">
      <InputField />
      <CurrencySelect />

      <div className="pt-4">
        <ConvertButton />
      </div>
    </form>
  )
}