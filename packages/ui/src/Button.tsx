import React from 'react';
import classNames from 'classnames';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary';
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', className, ...props }) => {
    const buttonClass = classNames('button', className, {
        'button--primary': variant === 'primary',
        'button--secondary': variant === 'secondary',
    });

    return <button className={buttonClass} {...props} />;
};

export default Button;