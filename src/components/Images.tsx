// /components/Images

// import Image from '/next/image'


export function Images({images}) {
  return (
    <div key="images" >
      {images.map(image =>
        <img alt="Image" src={image.src} />
      )}
    </div>
  )
}
