import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import TransferCard from '../../components/TransferCard';
import { fetchTransferDetails } from '../../lib/api';

const TransferDetails = () => {
    const router = useRouter();
    const { id } = router.query;
    const [transfer, setTransfer] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (id) {
            const getTransferDetails = async () => {
                try {
                    const data = await fetchTransferDetails(id);
                    setTransfer(data);
                } catch (err) {
                    setError(err.message);
                } finally {
                    setLoading(false);
                }
            };

            getTransferDetails();
        }
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div>
            {transfer ? (
                <TransferCard transfer={transfer} />
            ) : (
                <div>No transfer found.</div>
            )}
        </div>
    );
};

export default TransferDetails;