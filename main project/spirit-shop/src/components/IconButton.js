import React from 'react';
import { Link } from 'react-router-dom';

const IconButton = ({ icon, to, className = '' }) => {
  const buttonClass = `icon-button ${className}`;

  if (to) {
    return <Link to={to} className={buttonClass}>{icon}</Link>;
  }

  return <button className={buttonClass}>{icon}</button>;
};

export default IconButton;