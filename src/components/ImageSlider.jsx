import React from 'react'
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";


export const ImageSlider = ({images}) => {
  return (
    <div className='w-full xl:w-1/2 m-auto'>
        <ImageGallery items={images}
        autoPlay={true}
        showPlayButton={false}
        showFullscreenButton={false}
        showNav={false} />

    </div>


  )
}
