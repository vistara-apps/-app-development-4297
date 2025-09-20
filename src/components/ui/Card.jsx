import React from 'react';

const Card = ({ children, className = '', variant = 'default', ...props }) => {
  const baseStyles = 'bg-surface rounded-lg';
  
  const variants = {
    default: 'shadow-card border border-gray-200',
    elevated: 'shadow-lg border border-gray-200',
  };

  const classes = `${baseStyles} ${variants[variant]} ${className}`;

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

export default Card;