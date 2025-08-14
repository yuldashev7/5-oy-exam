import React from 'react';

const styles = {
  topFooterInput: {
    width: '280px',
    paddingTop: '20px',
    paddingBottom: '20px',
    paddingLeft: '13px',
    borderRadius: '16px',
    border: 'none',
    outline: 'none',
  },
};

const Input = ({ placeholder, type = 'text', variant = '' }) => {
  return (
    <input
      style={styles[variant] || {}}
      placeholder={placeholder}
      type={type}
    />
  );
};

export default Input;
