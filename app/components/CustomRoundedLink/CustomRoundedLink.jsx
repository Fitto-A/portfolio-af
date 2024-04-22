import React from 'react';
import './customRoundedLink.scss';
import Link from 'next/link';

const CustomRoundedLink = ({ children, ...otherProps }) => {
    return (
        <Link target="_blank" className="animation-btn" {...otherProps}>
            {children}
        </Link>
    );
};

export default CustomRoundedLink;
