import React from 'react';

interface TransferCardProps {
    title: string;
    description: string;
    price: number;
    imageUrl: string;
    onBook: () => void;
}

const TransferCard: React.FC<TransferCardProps> = ({ title, description, price, imageUrl, onBook }) => {
    return (
        <div className="transfer-card">
            <img src={imageUrl} alt={title} className="transfer-card-image" />
            <h3 className="transfer-card-title">{title}</h3>
            <p className="transfer-card-description">{description}</p>
            <p className="transfer-card-price">${price.toFixed(2)}</p>
            <button className="transfer-card-button" onClick={onBook}>
                Book Now
            </button>
        </div>
    );
};

export default TransferCard;