import { useState, useEffect } from "react";

function usecurrency(currency) {
    const [data, setData] = useState({})
    useEffect(() => {
        let url = `https://latest.currency-api.pages.dev/v1/currencies/${currency}.json`
        fetch(url)
            .then(res => res.json())
            .then((res) => setData(res[currency]))
            .catch((err) => console.error("Error fetching currency data:", err));

    }, [currency])
    return data
    console.log(data);

}
export default usecurrency