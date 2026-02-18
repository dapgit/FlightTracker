'use server'

export async function getFlightData(flightNumber: string) {
    const API_KEY = process.env.AVIATION_STACK_KEY;
    if (!API_KEY) {
        throw new Error('API Key is missing');
    }

    try {
        const response = await fetch(
            `http://api.aviationstack.com/v1/flights?access_key=${API_KEY}&flight_iata=${flightNumber}&limit=1`
        );

        if (!response.ok) {
            throw new Error(`API Error: ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Failed to fetch flight data:', error);
        return null;
    }
}
