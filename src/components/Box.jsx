import {useId} from 'react';

function Box({
    label,
    amt,
    onAmtChange,
    onCurrencyChange,
    currentCurrency,
    currencyOptions=[],
    amtDisabled=false
    }) {

    const amountId = useId();

    return (
        <div className='bg-yellow/30 h-20 w-5/7 rounded-2xl flex pr-8'>
            <div className='flex flex-col items-center justify-between'>
                <label 
                htmlFor={amountId}
                className='inline-block'
                >{label}</label>

                <input
                id={amountId}
                className='outline-none w-1/2 bg-white/5 p-3 rounded-3xl'
                type="number"
                placeholder='Amount'
                value={amt}
                onChange={(e) => onAmtChange && onAmtChange(Number(e.target.value))}
                readOnly={amtDisabled}
                />
            </div>

            <div className='flex flex-col'>
                <p className="mb-2 w-full">Currency Type</p>
                <select 
                className="px-4 py-2 text-sm rounded-lg bg-yellow/80 text-darkpurple font-medium
                 border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-darkpurple cursor-pointer"
                value={currentCurrency}
                onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
                >
                    {currencyOptions.map((currency) => (
                        <option 
                        className='text-sm text-darkpurple font-medium bg-yellow/20 bg-transparent'
                        key={currency} value={currency}>
                        {currency}
                        </option>
                    ))}
                </select>
            </div>

        </div>
        
    )
}

export default Box;
