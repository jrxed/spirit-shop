import React from 'react';
import { Link } from 'react-router-dom';

const NavButton = ({ children, className = '', icon, to }) => {
  const content = (
    <>
      {icon}
      <span>{children}</span>
    </>
  );

  const buttonClass = `nav-button ${className}`;

  if (to) {
    return <Link to={to} className={buttonClass}>{content}</Link>;
  }

  return <button className={buttonClass}>{content}</button>;
};

export default NavButton;