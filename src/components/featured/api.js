import axios from 'axios';

const API_URL = "http://localhost:3000/dashboard/revenuedetail";

export const fetchFeaturedData = async () => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    }
    catch (error) {
        console.error('Error fetching featured data:', error);
        throw error;
    }
};
