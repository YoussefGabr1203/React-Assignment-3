import React, { useState } from 'react';
import ProductCard from './components/ProductCard';

const productsList = [
  { id: 1, name: "Wireless Mouse", price: 25.99, image: "https://placehold.co/600x400?text=Wireless+Mouse" },
  { id: 2, name: "Mechanical Keyboard", price: 59.99, image: "https://placehold.co/600x400?text=Mechanical+Keyboard" },
  { id: 3, name: "HD Monitor", price: 149.99, image: "https://placehold.co/600x400?text=HD+Monitor" },
  { id: 4, name: "USB-C Hub", price: 19.99, image: "https://placehold.co/600x400?text=USB-C+Hub" },
  { id: 5, name: "External SSD", price: 89.99, image: "https://placehold.co/600x400?text=External+SSD" },
  { id: 6, name: "Webcam 1080p", price: 39.99, image: "https://placehold.co/600x400?text=Webcam+1080p" },
  { id: 7, name: "Bluetooth Speaker", price: 45.00, image: "https://placehold.co/600x400?text=Bluetooth+Speaker" },
  { id: 8, name: "Smartphone Stand", price: 12.49, image: "https://placehold.co/600x400?text=Smartphone+Stand" },
  { id: 9, name: "Wireless Charger", price: 22.95, image: "https://placehold.co/600x400?text=Wireless+Charger" },
  { id: 10, name: "Gaming Headset", price: 69.99, image: "https://placehold.co/600x400?text=Gaming+Headset" },
  { id: 11, name: "Laptop Sleeve", price: 18.00, image: "https://placehold.co/600x400?text=Laptop+Sleeve" },
  { id: 12, name: "Ergonomic Chair", price: 199.99, image: "https://placehold.co/600x400?text=Ergonomic+Chair" },
  { id: 13, name: "Graphic Tablet", price: 79.50, image: "https://placehold.co/600x400?text=Graphic+Tablet" },
  { id: 14, name: "Noise Cancelling Earbuds", price: 59.00, image: "https://placehold.co/600x400?text=Noise+Cancelling+Earbuds" },
  { id: 15, name: "LED Desk Lamp", price: 29.99, image: "https://placehold.co/600x400?text=LED+Desk+Lamp" },
  { id: 16, name: "Portable Projector", price: 129.99, image: "https://placehold.co/600x400?text=Portable+Projector" },
  { id: 17, name: "Action Camera", price: 99.95, image: "https://placehold.co/600x400?text=Action+Camera" },
  { id: 18, name: "Fitness Tracker", price: 49.90, image: "https://placehold.co/600x400?text=Fitness+Tracker" },
  { id: 19, name: "Wireless Router", price: 75.00, image: "https://placehold.co/600x400?text=Wireless+Router" },
  { id: 20, name: "Smartwatch", price: 119.00, image: "https://placehold.co/600x400?text=Smartwatch" }
];

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = productsList.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container py-5">
      <header className="mb-5 text-center">
        <h1 className="display-4 fw-bold mb-3" style={{ color: '#2c3e50' }}>Tech Haven</h1>
        <p className="lead text-muted">Find the best tech gadgets to boost your productivity.</p>
        
        <div className="row justify-content-center mt-4">
          <div className="col-md-8 col-lg-6">
            <div className="input-group input-group-lg shadow-sm rounded-pill overflow-hidden border">
              <span className="input-group-text bg-white border-0 ps-4 text-muted">
                Search
              </span>
              <input 
                type="text" 
                className="form-control border-0 bg-white" 
                placeholder="Type a product name..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search Products"
              />
            </div>
          </div>
        </div>
      </header>

      <div className="row g-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className="col-12 text-center py-5">
            <div className="p-5 bg-light rounded-4 shadow-sm border">
              <h3 className="text-muted fw-bold mb-3">No results found</h3>
              <p className="text-muted mb-0 fs-5">We couldn't find any products matching "{searchTerm}".</p>
              <button 
                className="btn btn-outline-primary mt-4 rounded-pill px-4"
                onClick={() => setSearchTerm('')}
              >
                Clear Search
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
