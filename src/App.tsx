import { useState } from "react"
import { CurrencySelect } from "./components/currencySelect/currencySelect.js"
import { Header } from "./components/header/header.js"
import { InputField } from "./components/inputField/inputField.js"
import { ResultBox } from "./components/resultBox/resultBox.js"
import { WaveBackground } from "./components/waveBack/waveBack.js"
import { ConverterForm } from "./components/convertForm/convertForm.js"
import { ConverterCard } from "./components/convertCard/convertCard.js"

function App() {
  
  return (
    <>
    {/* <Header/> */}
    {/* <WaveBackground/> */}
    {/* <InputField
      label="Valor" 
      placeholder="100,00"
      valuePrice={valuePrice}
      setValuePrice={setValuePrice}
     /> */}
    {/* <CurrencySelect type={type} setType={setType}/> */}
    {/* <ConverterForm/> */}
    <ConverterCard/>
    </>
  )
}

export default App
