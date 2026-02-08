import React, { useEffect, useState } from 'react'
import PixabayContext from './PixabayContext'

const PixabayState = (props) => {
    const [imageData, setImageData] = useState([])
    const [querry,setQuerry] = useState('london')
    useEffect(() => {
        const fetchData = async () => {
            const api = await fetch(`https://pixabay.com/api/?key=54565506-ba1482e453b3f737b257d07ef&q=${querry}&image_type=photo&pretty=true&per_page=100`)
            const data = await api.json();
            setImageData(data.hits)
            console.log(data.hits)
        }
        fetchData();

    }, [querry]);

    const fetchImageByCategory = async (cat) =>{
            
            const api = await fetch(`https://pixabay.com/api/?key=54565506-ba1482e453b3f737b257d07ef&q=${cat}&image_type=photo&pretty=true&per_page=100`)
            
            
            const data = await api.json();

            setImageData(data.hits)
            console.log(data.hits)
           
    }


      return (
        <PixabayContext.Provider value={{imageData,fetchImageByCategory,setQuerry}}>

            {props.children}

        </PixabayContext.Provider>
    )
}



export default PixabayState