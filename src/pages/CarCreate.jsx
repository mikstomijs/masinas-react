import axios from '/src/config/axios'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import CarForm from '../components/CarForm'

function CarCreate() {
    const [loading, setLoading] = useState(false)
    const [errors, setErrors] = useState({})
    const navigate = useNavigate()

    async function handleSubmit(formData) {
        setLoading(true)
        setErrors({})
        try {
            await axios.post('/api/cars', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',   
                },
            })
            navigate('/')
        } catch (err) {
            if (err.response?.status === 422) {
                setErrors(err.response.data.errors)
            } else {
                setErrors({ general: ['Something went wrong'] })
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <h1>Pievienot mašīnu</h1>
            <CarForm onSubmit={handleSubmit} loading={loading} errors={errors} />
        </>
    )
}

export default CarCreate