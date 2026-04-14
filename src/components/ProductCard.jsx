import React from 'react';

const ProductCard = ({ product }) => {
  return (
    <div className="col-12 col-md-6 col-lg-4 mb-4">
      <div className="card h-100 shadow-sm border-0 transition-hover">
        <img 
          src={product.image} 
          className="card-img-top p-3" 
          alt={product.name} 
          style={{ objectFit: 'contain', height: '200px', borderRadius: '1rem' }}
        />
        <div className="card-body d-flex flex-column text-center">
          <h5 className="card-title fw-bold mb-3" style={{ color: '#2c3e50' }}>{product.name}</h5>
          <p className="card-text fs-4 fw-semibold mt-auto" style={{ color: '#e74c3c' }}>
            ${product.price.toFixed(2)}
          </p>
          <button className="btn btn-primary mt-3 rounded-pill fw-medium">View Details</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
