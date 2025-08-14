import React from 'react'
import './DescriptionBox.css'

const DescriptionBox = () => {
  return (
    <div className='discriptionbox'>
      <div className="descriptionbox-navigater">
        <div className="descriptionbox-nav-box"> Description</div>
        <div className="descriptionbox-nav-box fade">Reviews (122)</div>
      </div>
      <div className="descriptionbox-description">
        <p>An e-commerce website is an online platform that facilitates the buying and selling of products or services over the internet. It serves as a virtual marketplac where businesses and individuals ca showcase their products, interact with customers and conduct transactions without the need for a physical presence. E-commerce websites have gained immense popularity due to their convenience, accessibility, and the global reach they offer.</p>
        <p>E-commerce websites typically display products or services along with detailed descriptions, images, prices and any available variations. Each product useally gas its own dedicated page with relevant information.</p>
      </div>
    </div>
  )
}

export default DescriptionBox
