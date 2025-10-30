import React from 'react';
import Hero from '../components/Hero';
import { Button } from '@monorepo/ui';

const Page: React.FC = () => {
    return (
        <div>
            <Hero />
            <Button variant="primary">Click Me</Button>
        </div>
    );
};

export default Page;