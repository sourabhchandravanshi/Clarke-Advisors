import React from 'react';

interface LogoProps {
    variant?: 'default' | 'white' | 'gold';
    className?: string;
    showTagline?: boolean; // Kept for interface compatibility
}

const Logo: React.FC<LogoProps> = ({
    variant = 'default',
    className = "h-12 w-auto",
}) => {
    return (
        <img
            src="/assets/images/animated-logo.gif"
            alt="Clarke Advisors"
            className={`${className} object-contain transition-all duration-300 antialiased`}
            style={{
                imageRendering: '-webkit-optimize-contrast',
                transform: 'translateZ(0)' // Hardware acceleration
            }}
        />
    );
};

export default Logo;
