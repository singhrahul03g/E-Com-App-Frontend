import React from 'react';
import "./ProductCard.css"

function ProductCard({ product, click }) {
  return (<>
   <div className="product-card">
     
      <img onClick={()=>click(product.id)} src={product.url} alt={product.name} />
     
    </div>
  </>
   
  );
}

export default ProductCard;







