import { useState } from "react";
import { ConvertButton } from "../convertButton/convenrtButton.js";
import { CurrencySelect } from "../currencySelect/currencySelect.js";
import { InputField } from "../inputField/inputField.js";

// tenho que pegar o valor da moeda agora 

const rates = {
  usd: 5.14,
  eur: 5.95,
  gbp: 6.88,
  ars: 0.0036,
  btc: 310523.93
}

type Currency = 'usd' | 'eur' | 'gbp' | 'ars' | 'btc'

export function ConverterForm() {
  const [valuePrice, setValuePrice] = useState('')
  const [type, setType] = useState<Currency>('usd')
  const [result, setResult] = useState(0)

  const handleConvert = () => {
    const value = parseFloat(valuePrice)
     if(isNaN(value)) {
      alert('Por favor, insira um valor numérico válido.')
      return
     }
     if(!type){
      alert('Por favor, selecione uma moeda.')
      return
     }

     const convertedValue = value * rates[type]
      setResult(convertedValue)
  }
  return (
    <form className="space-y-5 p-10">
      <InputField 
      label="Valor" 
      placeholder="100,00"
      valuePrice={valuePrice}
      setValuePrice={setValuePrice}
      />
      <CurrencySelect type={type} setType={setType}/>

      <div className="pt-4">
        <ConvertButton onClick={handleConvert} />
      </div>

       <div className="rounded-b-3xl bg-[#24265a] px-10 py-8 text-center">
      <p className="mb-3 text-sm font-medium text-indigo-300">
        {result > 0 ? `${type} ${valuePrice} = R$ ${result.toFixed(2)}` : 'Faça a conversão para ver o resultado'}
      </p>
    </div>
    </form>
  )
}