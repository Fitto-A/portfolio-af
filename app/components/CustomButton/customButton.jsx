import React from 'react';
import './customButton.scss';

const CustomButton = ({ children, ...otherProps }) => {
    return (
        <button className="form-btn animacion-btn p-2 text-xs rounded" {...otherProps}>
            {children}
        </button>
    );
};

export default CustomButton;
