
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Collections.css';

const collectionsData = [
  {
    id: 1,
    title: 'ALL PRODUCTS',
    image: '/images/Shop/allproduct.png',
    category: 'all',
  },
  {
    id: 2,
    title: 'TOTE HAND BAGS',
    image: '/images/Shop/handbag.png',
    category: 'bags',
  },
  {
    id: 3,
    title: 'HOODIES',
    image: '/images/Shop/hoodies.png',
    category: 'hoodies',
  },
  {
    id: 4,
    title: 'TEES',
    image: '/images/Shop/tee.png',
    category: 'tees',
  },
];

const Collections = ({ category = 'all' }) => {
  const navigate = useNavigate();

  const filteredCollections =
    category === 'all'
      ? collectionsData
      : collectionsData.filter(
          (item) => item.category === category
        );

  const handleCardClick = (category) => {
    navigate(`/${category === 'all' ? 'allproducts' : category}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
  <div className="collections-wrapper">

    {category === 'hoodies' && (
      <h2 className="collections-heading">
        POPULAR COLLECTIONS
      </h2>
    )}

    <div className="collections-container">
      {filteredCollections.map((item) => (
        <div
          key={item.id}
          className="collection-card"
          onClick={() => handleCardClick(item.category)}
        >
          <div className="image-box">
            <img src={item.image} alt={item.title} />
          </div>

          <p className="collection-label">
            {item.title}
          </p>
        </div>
      ))}
    </div>

  </div>
);
}
export default Collections;
