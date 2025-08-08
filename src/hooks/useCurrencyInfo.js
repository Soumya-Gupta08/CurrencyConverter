import { useState, useEffect } from "react";

const url=`https://v6.exchangerate-api.com/v6/b842c4b5ffcc797b75bf17eb/latest/`

const useCurrencyInfo=(currency) => {
    const [data, setData]=useState({});
    const [error, setError] = useState(null);

    useEffect(() => {
        
        const fetchCurrencyData=async () => {
            try{
                const res=await fetch(`${url}${currency}`);
                if (!res.ok) throw new Error("Network response was not ok");
                const data=await res.json();
                setData(data);
                

            } catch (error) {
                setError(err.message);
                console.error("Currency fetch error:", err);
            }
        };
        fetchCurrencyData();
    }, [currency]);

    return data.conversion_rates;
}

export default useCurrencyInfo;