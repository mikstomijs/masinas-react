import { useState } from 'react'

const maxYear = new Date().getFullYear() + 1

function CarForm({ initialData = {}, onSubmit, loading, errors = {} }) {
    const [form, setForm] = useState({
        title: initialData.title || '',
        description: initialData.description || '',
        brand: initialData.brand || '',
        model: initialData.model || '',
        year: initialData.year || '',
        mileage: initialData.mileage || '',
        price: initialData.price || '',
        fuel: initialData.fuel || '',
        transmission: initialData.transmission || '',
    })

    const [images, setImages] = useState([])

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    function handleChangeImage(e) {
        const upload = Array.from(e.target.files)

        setImages((prev) => [...prev, ...upload])
    }

    function handleSubmit(e) {
        e.preventDefault()

        const data = new FormData()

        Object.keys(form).forEach(key => {
            data.append(key, form[key])
        })

        images.forEach(image => {
            data.append('images[]', image)
        })

        onSubmit(data)
    }

    return (
        <form onSubmit={handleSubmit}>
            {errors.general && <p style={{ color: 'red' }}>{errors.general[0]}</p>}

            <input name="title" placeholder="Nosaukums" value={form.title} onChange={handleChange} required />
            {errors.title && <p style={{ color: 'red' }}>{errors.title[0]}</p>}

            <textarea name="description" placeholder="Apraksts" value={form.description} onChange={handleChange} required />
            {errors.description && <p style={{ color: 'red' }}>{errors.description[0]}</p>}

            <input name="brand" placeholder="Marka" value={form.brand} onChange={handleChange} required />
            {errors.brand && <p style={{ color: 'red' }}>{errors.brand[0]}</p>}

            <input name="model" placeholder="Modelis" value={form.model} onChange={handleChange} required />
            {errors.model && <p style={{ color: 'red' }}>{errors.model[0]}</p>}

            <input name="year" type="number" placeholder="Gads" min="1900" max={maxYear} value={form.year} onChange={handleChange} required />
            {errors.year && <p style={{ color: 'red' }}>{errors.year[0]}</p>}

            <input name="mileage" type="number" placeholder="Nobraukums (km)" min="0" value={form.mileage} onChange={handleChange} required />
            {errors.mileage && <p style={{ color: 'red' }}>{errors.mileage[0]}</p>}

            <input name="price" type="number" placeholder="Cena (€)" min="0" step="0.01" value={form.price} onChange={handleChange} required />
            {errors.price && <p style={{ color: 'red' }}>{errors.price[0]}</p>}

            <select name="fuel" value={form.fuel} onChange={handleChange} required>
                <option value="">Degviela</option>
                <option value="Benzīns">Benzīns</option>
                <option value="Dīzelis">Dīzelis</option>
            </select>
            {errors.fuel && <p style={{ color: 'red' }}>{errors.fuel[0]}</p>}

            <select name="transmission" value={form.transmission} onChange={handleChange} required>
                <option value="">Ātrumkārba</option>
                <option value="Automātiskā">Automātiskā</option>
                <option value="Manuālā">Manuālā</option>
            </select>
            {errors.transmission && <p style={{ color: 'red' }}>{errors.transmission[0]}</p>}

            <input name="images" type="file" multiple accept="image/jpeg,image/png,image/jpg,image/webp" onChange={handleChangeImage} />

            <button disabled={loading}>{loading ? 'Saglabā...' : 'Saglabāt'}</button>
        </form>
    )
}

export default CarForm
