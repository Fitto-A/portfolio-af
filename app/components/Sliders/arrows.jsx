import React from 'react';

export const ArrowLeft = ({ active, disabled }) => (
    <button
        type="button"
        className={`keen-slider__arrow keen-slider__arrow--left ${active ? 'active' : ''} ${
            disabled ? 'disabled' : ''
        }`}
    >
        <svg viewBox="0 0 100 100" width="20" height="20">
            <path d="M50,0 L50,100" stroke="currentColor" strokeWidth="2" />
        </svg>
    </button>
);

export const ArrowRight = ({ active, disabled }) => (
    <button
        type="button"
        className={`keen-slider__arrow keen-slider__arrow--right ${active ? 'active' : ''} ${
            disabled ? 'disabled' : ''
        }`}
    >
        <svg viewBox="0 0 100 100" width="20" height="20">
            <path d="M50,100 L50,0" stroke="currentColor" strokeWidth="2" />
        </svg>
    </button>
);
