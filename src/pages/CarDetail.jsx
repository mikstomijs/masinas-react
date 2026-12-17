import { useParams, useNavigate, Link } from 'react-router'
import { useEffect, useState } from 'react'
import CarImages from './CarImages'

function CarDetail() {
    const navigate = useNavigate()
    const { id } = useParams()
    const [car, setCar] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        async function fetchCar() {
            try {
                const response = await fetch('http://localhost:8000/api/cars/' + id)
                if (!response.ok) {
                    throw new Error('Not found')
                }
                const carFromAPI = await response.json()
                setCar(carFromAPI)
            } catch {
                setError('Mašīnu nevarēja ielādēt.')
            } finally {
                setLoading(false)
            }
        }
        fetchCar()
    }, [id])

    return (
        <div>
            <h2><Link to="/">Mašīnas</Link></h2>
            {loading ? (
                <p>Lādējas...</p>
            ) : error ? (
                <p>{error}</p>
            ) : car && (
                <>
                    <h1>{car.title}</h1>
                    <p>{car.description}</p>
                    <p>Marka: {car.brand}</p>
                    <p>Modelis: {car.model}</p>
                    <p>Gads: {car.year}</p>
                    <p>Nobraukums: {car.mileage} km</p>
                    <p>Degviela: {car.fuel}</p>
                    <p>Ātrumkārba: {car.transmission}</p>
                    <p>Cena: {car.price} €</p>

                    <button onClick={() => navigate(`/cars/${id}/edit`)}>
                        Edit Car
                    </button>

                    <CarImages />
                </>
            )}
        </div>
    )
}

export default CarDetail
