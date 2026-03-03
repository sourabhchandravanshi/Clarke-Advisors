import React from 'react';

interface LogoProps {
    variant?: 'default' | 'white' | 'gold';
    className?: string;
    showTagline?: boolean;
}

const Logo: React.FC<LogoProps> = ({
    variant = 'default',
    className = '',
}) => {
    const isWhite = variant === 'white';
    // For text, we can respect the white variant, but we'll use native colors for the icon
    // since applying a strict invert might completely hide or ruin a colored favicon.
    const textColor = isWhite ? 'text-white' : 'text-navy';
    const taglineColor = isWhite ? 'text-white/70' : 'text-navy/60';

    return (
        <div className={`flex items-center gap-2 ${className}`}>
            <img
                src="/assets/images/favicon.png"
                alt="Clarke Advisors Icon"
                className="h-7 w-7 md:h-8 md:w-8 object-contain flex-shrink-0"
            />
            <div className="flex flex-col justify-center leading-none border-l border-white/20 pl-2">
                <span className={`${textColor} font-serif font-bold tracking-tight text-sm md:text-base whitespace-nowrap drop-shadow-sm`}>
                    Clarke Advisors LLC
                </span>
                <span className={`${taglineColor} font-sans uppercase tracking-[0.15em] text-[7px] md:text-[8px] font-medium mt-[3px] whitespace-nowrap`}>
                    Private investment bank
                </span>
            </div>
        </div>
    );
};

export default Logo;
