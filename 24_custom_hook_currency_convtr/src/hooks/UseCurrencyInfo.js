import React, { useEffect, useState } from "react";

function UseCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    fetch(`https://open.er-api.com/v6/latest/inr`)
      .then((res) => res.json())
      .then((res) => {
        setData(res.rates); // the API returns rates inside `res.rates`
      })
      .catch((err) => {
        console.error("Error fetching currency data:", err);
        setData({});
      });
  }, [currency]);

  return data;
}

export default UseCurrencyInfo;
