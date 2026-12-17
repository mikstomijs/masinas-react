import { Link } from 'react-router'

function Car({ id, title, mainImage, price }) {
    return (
        <article>
            {mainImage
            ? <img src={mainImage} style={{height: "200px", width: "300px"}}/>
            : <p>Nav attēla</p>
            }
            <Link to={`/cars/${id}`}>{id} - {title} - ${price}</Link>
        </article>
    )
}

export default Car