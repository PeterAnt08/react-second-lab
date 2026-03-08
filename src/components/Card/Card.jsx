import React from 'react';
import './Card.css';

function Card(props) {
  return (
    <div className="card">
      <img src={props.image} alt={props.title} className="card-image" />
      <div className="card-body">
        <h3 className="card-title">{props.title}</h3>
        <p className="card-description">{props.description}</p>
        <button className="card-button" onClick={() => alert(props.title)}>
          Дізнатися більше
        </button>
      </div>
    </div>
  );
}

export default Card;