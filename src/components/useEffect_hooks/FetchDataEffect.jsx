import React, { useEffect, useState } from 'react'

const FetchDataEffect = () => {

    const [posts, setPosts] = useState([]);

    // useEffect(() => {
    //     async function getData() {
    //         const response = await fetch("https://jsonplaceholder.typicode.com/posts")
    //         const data = await response.json()
    //         if (data && data.length) setData(data)
    //     }

    //     getData();
    // },
    //     [])

    useEffect(() => {

        const fetchData = async () => {
            const response = await fetch("https://jsonplaceholder.typicode.com/posts")
            
            const data = await response.json()

            setPosts(data)
        }

        fetchData();
    }, []);





    return (
        <div>
            <h1>First Post Title:</h1>
            {posts.length > 0 ? <h2>{posts[0].title}</h2> : <p>Loading...</p>}
        </div>
    )
}

export default FetchDataEffect