import { useState, useEffect } from 'react';
import axios from 'axios';

const useBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const response = await axios.get('/api/bookings');
                setBookings(response.data);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, []);

    const createBooking = async (bookingData) => {
        try {
            const response = await axios.post('/api/bookings', bookingData);
            setBookings((prevBookings) => [...prevBookings, response.data]);
        } catch (err) {
            setError(err);
        }
    };

    return { bookings, loading, error, createBooking };
};

export default useBookings;