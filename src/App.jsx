import useCurrencyInfo from './hooks/useCurrencyInfo';
import Box from './components/box';
import { useState } from 'react';



function App() {

  const [amt, setAmt]=useState(0);
  const [from, setFrom] = useState("USD")
  const [to, setTo] = useState("INR")
  const [convertedAmount, setConvertedAmount] = useState(0)

  const data=useCurrencyInfo(from);
  const options=Object.keys(data || {});
  

  const swap=() => {
    setFrom(to);
    setTo(from);
  }
  
  const convert=() => {
    setConvertedAmount(amt*data[to])
  }
  

  return (
    <div >
      <form
        className='h-80 w-120 bg-darkpurple/15 rounded-2xl flex flex-col gap-6'
        onSubmit={(e) => {
          e.preventDefault();
          convert()
        }}
      >
        <Box 
        label="From"
        amt={amt}
        onAmtChange={(val) => setAmt(val)}
        onCurrencyChange={(currency) => setFrom(currency)}
        currencyOptions={options}
        currentCurrency={from}
        />
        <button 
        onClick={swap}
        className='h-10 w-10 bg-darkpink absolute -translate-y-8 rounded-xl button flex'>
          <span className="material-symbols-outlined">
            swap_vert
          </span>
        </button>
        <Box 
        label="To"
        amt={convertedAmount}
        onCurrencyChange={(currency) => setTo(currency)}
        currencyOptions={options}
        currentCurrency={to}
        amtDisabled={true}
        />
        <button 
        onClick={convert}
        className='h-10 w-5/7 bg-darkpurple rounded-2xl button font-bold space-x-6'>Convert {from} to {to}</button>
      </form>
    </div>
  )
}

export default App
