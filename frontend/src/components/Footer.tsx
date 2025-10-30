import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer style={{ textAlign: 'center', padding: '20px', background: '#f1f1f1' }}>
            <p>&copy; {new Date().getFullYear()} Transfer.Xiva. All rights reserved.</p>
            <nav>
                <a href="/terms">Terms of Service</a> | 
                <a href="/privacy">Privacy Policy</a> | 
                <a href="/contact">Contact Us</a>
            </nav>
        </footer>
    );
};

export default Footer;