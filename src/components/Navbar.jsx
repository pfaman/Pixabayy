import React, { useContext } from 'react'
import PixabayContext from '../context/PixabayContext'

const Navbar = () => {

    const { fetchImageByCategory } = useContext(PixabayContext)

    return (
        <div className='container text-center my-3' >
            <button type="button" onClick={() => fetchImageByCategory("nature")} className="btn btn-outline-primary mx-3">Nature</button>
            <button type="button" onClick={() => fetchImageByCategory("music")} className="btn btn-outline-warning mx-3">Music</button>
            <button type="button" onClick={() => fetchImageByCategory("fashion")} className="btn btn-outline-success mx-3">Fashion</button>
            <button type="button" onClick={() => fetchImageByCategory("People")} className="btn btn-outline-danger mx-3">people</button>
            <button type="button" onClick={() => fetchImageByCategory("sports")} className="btn btn-outline-warning mx-3">Sports</button>
            <button type="button" onClick={() => fetchImageByCategory("transportation")} className="btn btn-outline-info mx-3">Transportation</button>
            <button type="button" onClick={() => fetchImageByCategory("travel")} className="btn btn-outline-light mx-3">Travel</button>
            <button type="button" onClick={() => fetchImageByCategory("religion")} className="btn btn-outline-success mx-3">Religion</button>
        </div >
    )
}

export default Navbar
