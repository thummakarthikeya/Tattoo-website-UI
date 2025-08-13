import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './css/Home.css';
import DesignerSlider from './DesignerSlider';

// Constants
const LOCATIONS = ['London', 'New York', 'Miami', 'Los Angeles', 'Manchester', 'Copenhagen'];
const API_BASE_URL = 'http://localhost:5000';

const Home = () => {
  const [cards, setCards] = useState([]);

  useEffect(() => {
    const fetchCards = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/cards`);
        setCards(response.data);
      } catch (error) {
        console.error('Error fetching cards:', error);
      }
    };
    fetchCards();
  }, []);

  const handleLike = async (id) => {
    try {
      await axios.post(`${API_BASE_URL}/cards/${id}/like`);
      setCards(prevCards => prevCards.map(card =>
        card.id === id ? { ...card, likes: card.likes + 1 } : card
      ));
    } catch (error) {
      console.error('Error liking card:', error);
    }
  };

  return (
    <div>
      <div className='containers'>
        <h1 className='headding'>
          Get matched with <br />
          the perfect tattoo artist
        </h1>
        <p style={{ fontSize: '18px' }}>Explore locations</p>
        <div className='locationsbuttons'>
          {LOCATIONS.map((location, index) => (
            <button className='butt' key={index}>{location}</button>
          ))}
        </div>
      </div>

      <div className='intro'>
        <h1>Tattoo Website</h1>
        <p>
          Inspirational designs, illustrations, and graphic elements from the world's best designers.
          Want more inspiration? Browse our search results...
        </p>
      </div>

      <div className="card-container">
        {cards.map(card => (
          <div className="tattoo-card" key={card.id}>
            <img src={card.image} alt={card.title} className="card-image" />
            <div className="card-content">
              <h3>{card.title}</h3>
              <p className="creator">By {card.creator}</p>
              <p className="tags">{card.tags}</p>
              <div className="card-footer">
                <span>👁 {card.views}</span>
                <button onClick={() => handleLike(card.id)}>❤️ {card.likes}</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <DesignerSlider />
    </div>
  );
};

export default Home;
