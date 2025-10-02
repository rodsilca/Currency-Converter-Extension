document.addEventListener("DOMContentLoaded", function(){

    async function convert(){
        const amountField1 = document.getElementById("amountToConvert");
        const amountField2 = document.getElementById("amountConverted");
        const currencyField1 = document.getElementById("currencyToConvert");
        const currencyField2 = document.getElementById("currencyConverted");

        let amount = amountField1.value;
        const currency = currencyField1.value;
        const currency2 = currencyField2.value;

        const apiKey = "YOUR API KEY"

        try{
            const res = await fetch(`https://v6.exchangerate-api.com/v6/${apiKey}/latest/${currency}`, {method: "get"});
            const data = await res.json();
            
            const rate = data.conversion_rates[currency2];
            
            amount = amount * rate;

            amountField2.value = amount.toFixed(2);

        }catch(error){
            console.error(error.message);
        }

    }

    document.getElementById("convert").addEventListener("click", convert)
})

