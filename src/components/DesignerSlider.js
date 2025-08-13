import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import './css/DesignerSlider.css';

// Constants
const API_BASE_URL = 'http://localhost:5000';
const SCROLL_AMOUNT = 300;

const DesignerSlider = () => {
  const [designers, setDesigners] = useState([]);
  const sliderRef = useRef();

  useEffect(() => {
    const fetchDesigners = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/designers`);
        setDesigners(response.data);
      } catch (error) {
        console.error('Error fetching designers:', error);
      }
    };
    fetchDesigners();
  }, []);

  const scroll = (direction) => {
    if (!sliderRef.current) return;
    
    sliderRef.current.scrollBy({ 
      left: direction === 'left' ? -SCROLL_AMOUNT : SCROLL_AMOUNT, 
      behavior: 'smooth' 
    });
  };

  return (
    <div className="designer-section">
      <h2>Latest Reviews</h2>
      <div className="slider-controls">
        <button onClick={() => scroll('left')} aria-label="Scroll left">&#8249;</button>
        <button onClick={() => scroll('right')} aria-label="Scroll right">&#8250;</button>
      </div>
      <div className="designer-slider" ref={sliderRef}>
        {designers.map(designer => (
          <div className="designer-card" key={designer.id}>
            <img src={designer.image} alt={designer.name} className="designer-image" />
            <div className="designer-info">
              <h3>{designer.name}</h3>
              <p className="studio">{designer.studio}</p>
              <p className="review">⭐ {designer.rating}/5</p>
              <p>{designer.review}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DesignerSlider;
