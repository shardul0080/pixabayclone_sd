import React, { useContext } from 'react'
import PixabayContext from '../context/PixabayContext'


const Navbar = () => {
    const {fetchImageByCategory,setQuerry} = useContext(PixabayContext)

    return (
        <>
        <div className='container text-center my-3'>
            <button type="button" onClick={()=> fetchImageByCategory('nature')}className="btn btn-outline-primary mx-4">Nature</button>
            <button type="button" onClick={()=> fetchImageByCategory('science')}className="btn btn-outline-secondary mx-4">Science</button>
            <button type="button" onClick={()=> fetchImageByCategory('computer')}className="btn btn-outline-success mx-4">Computer</button>
            <button type="button" onClick={()=> fetchImageByCategory('buildings')}className="btn btn-outline-danger mx-4">Buildings</button>
            <button type="button" onClick={()=> fetchImageByCategory('sports')}className="btn btn-outline-warning mx-4">Sports</button>
            <button type="button" onClick={()=> fetchImageByCategory('transportation')}className="btn btn-outline-info mx-4">Transportation</button>
            <button type="button" onClick={()=> fetchImageByCategory('travel')}className="btn btn-outline-light mx-4">Travel</button>
            <button type="button" onClick={()=> fetchImageByCategory('food')}className="btn btn-outline-success mx-4">Food</button>
        </div>
        <div className="container"style={{width:"800px"}}>
            <input type="text" onChange={(e)=>setQuerry(e.target.value)}className="form-control bg-dark text-light" ></input>
        </div>
        </>
    )
}

export default Navbar