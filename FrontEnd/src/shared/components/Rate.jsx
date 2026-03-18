import React from 'react'
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

function Rate({ rate }) {
  const stars = [];

  const fullStars = Math.floor(rate);
  const fraction = rate - fullStars;

  for (let i = 0; i < fullStars; i++) {
    stars.push(<FaStar key={`full-${i}`} className="text-warning" />);
  }

  if (fraction >= 0.5) {
    stars.push(<FaStarHalfAlt key="half" className="text-warning" />);
  }

  const totalStars = stars.length;
  for (let i = 0; i < 5 - totalStars; i++) {
    stars.push(<FaRegStar key={`empty-${i}`} className="text-warning" />);
  }

  return <div>{stars}</div>;
}

export default Rate;

