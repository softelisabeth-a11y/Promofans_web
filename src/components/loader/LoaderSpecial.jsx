import React from 'react'
import ReactDOM  from 'react-dom'
import './Loader.css'
import Loader from '../../assets/loader.gif'

const LoaderSpecial = () => {
  return ReactDOM.createPortal(
    <div className="wrapper">
        <div className="loader">
            <img src={Loader} alt="loading..." width='300'/>
        </div>
    </div>,
    document.getElementById('loader')
  )
}

export default LoaderSpecial