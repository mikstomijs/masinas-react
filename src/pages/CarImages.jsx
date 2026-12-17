import { useState, useEffect } from 'react'
import { useLocation, useParams } from 'react-router'
import axios from '/src/config/axios'

function CarImages() {
    const style = {
        height: "250px",
        width: "250px"
    }
    const { id } = useParams()
    const { pathname } = useLocation()
    const [images, setImages] = useState([])
    const [loading, setLoading] = useState(true)
    const [car, setCar] = useState({})
    const [deleteError, setDeleteError] = useState('')
    const [deletingImageId, setDeletingImageId] = useState(null)
    const isEditing = pathname.includes('/edit')

    useEffect(() => {
        async function fetchImages() {
            const response = await fetch('http://localhost:8000/api/cars/' + id + '/images')
            const imageURLs = await response.json()
            setImages(imageURLs)
            setLoading(false)
        }

        async function fetchCar() {
            const response = await fetch('http://localhost:8000/api/cars/' + id)
            const carData = await response.json()
            setCar(carData)
        }

        fetchImages()
        if (isEditing) {
            fetchCar()
        }
    }, [id, isEditing])


    async function handleDelete(imageId) {
        setDeletingImageId(imageId)
        setDeleteError('')
        try {
            await axios.delete(`/api/images/${imageId}`)
            setImages(currentImages => currentImages.filter(image => image.id !== imageId))
        } catch {
            setDeleteError('Could not delete image. Please try again.')
        } finally {
            setDeletingImageId(null)
        }
    }




    return (
        <div>
            {loading ? (
                <p>Lādējas...</p>
            ) : (
                <>
                    {deleteError && <p role="alert">{deleteError}</p>}
                    {images.map(image => (
                        <div key={image.id}>
                            <img src={image.image_url} alt="Car" style={style} />

                            {isEditing && (
                                <button
                                    type="button"
                                    onClick={() => handleDelete(image.id)}
                                    disabled={deletingImageId === image.id}
                                >
                                    {deletingImageId === image.id ? 'Dzēš...' : 'Izdzēst'}
                                </button>
                            )}
                        </div>
                    ))}
                </>
            )}
        </div>
    )
}

export default CarImages