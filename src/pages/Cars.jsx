import { useState, useEffect } from 'react'
import Car from '../Car'

function Cars() {
    const [cars, setCars] = useState([])
    const [mainImages, setMainImages] = useState([])
    const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchCars() {
      const response = await fetch("http://localhost:8000/api/cars")
      const carsFromAPI = await response.json()
      setCars(carsFromAPI)
      setLoading(false) 
    }

    async function fetchMainImages() {
      const response = await fetch('http://localhost:8000/api/cars/main_images')
      const mainImagesFromAPI = await response.json()
      setMainImages(mainImagesFromAPI)
    }
  fetchCars()
  fetchMainImages()
  }, [])

  return (
    <>
    <h1>Mašīnas</h1>
    {loading ? (
      <p>Lādējas...</p>
    ) : (
      <div className="main">
        {cars.map((car) => {
        const mainImage = mainImages.find(img => img.car_id === car.id)
        return (
          <Car 
            key={car.id} 
            {...car} 
            mainImage={mainImage?.image_url || null}
          />
          )
        })}
      </div>
    )}
    </>
  )
}

export default Cars