import { useEffect, useState } from "react"

const DataFetcher = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(data => {
        setData(data);
        setLoading(false)
      })
    }, [])
    
  return (
    <div>
        {
            loading ? (
                <h1>Loading...</h1>
            )   :   (
                <ul>
                    {data.map(post => (
                        <li key={post.id}>{post.title}</li>
                    ))}
                </ul>
            )
        }
    </div>
  )
}

export default DataFetcher

/*
  1. we have used useState for data and loading
  2. In useEffect,  we used fetch(), in which it bringing data and from url and convert that url data in json and then fill state variable data and loading according to it. It will run on only first render because we didn't passed any dependency
  3. if loading is true then <h1>Loading...</h1> will execute and we will see Loading on UI and if false then whatever data you brings from response then it will displayed
  (to see its effect go to chrome and inspect a network tab and look for no throttling and set it to 3G or slower 4G)
*/