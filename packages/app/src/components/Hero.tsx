import React from 'react';
import Button from '@your-scope/ui'; // Adjust the import path based on your workspace setup

const Hero: React.FC = () => {
    return (
        <div className="hero">
            <h1>Welcome to Our Application</h1>
            <p>Your journey starts here.</p>
            <Button>Get Started</Button>
        </div>
    );
};

export default Hero;