import React, { useContext } from 'react'
import PixabayContext from '../context/PixabayContext'

// const Images = () => {
//     const {imageData} = useContext(PixabayContext)
//   return (
//     <div>{imageData.map((image)=>{
//         <div key={image.id}>

//                 <img src={image.largeImageURL} alt="not found" />

//         </div>
//     })}
//     </div>
//   )
// }

const Images = () => {
    const { imageData } = useContext(PixabayContext);

    return (
        <div className="flex my-5">
            {imageData.length > 0 ? ( // Check if there are images to display
                imageData.map((image) => (
                    <div key={image.id} className="item">
                        <img src={image.largeImageURL} alt={image.tags} />
                    </div>
                ))
            ) : (
                <p>No images found.</p> // Handle case when there are no images
            )}
        </div>
    );
};

export default Images