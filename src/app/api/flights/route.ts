import { NextResponse } from 'next/server';

interface Flight {
    flightNumber: string;
    airline: string;
    origin: string;
    destination: string;
    departureTime: string;
    arrivalTime: string;
    status: 'On Time' | 'Delayed' | 'Cancelled';
    gate: string;
}

const MOCK_FLIGHTS: Flight[] = [
    {
        flightNumber: 'AA123',
        airline: 'American Airlines',
        origin: 'JFK - New York',
        destination: 'LHR - London',
        departureTime: '2023-10-27T18:30:00Z',
        arrivalTime: '2023-10-28T06:45:00Z',
        status: 'On Time',
        gate: 'B12',
    },
    {
        flightNumber: 'BA456',
        airline: 'British Airways',
        origin: 'LHR - London',
        destination: 'JFK - New York',
        departureTime: '2023-10-28T10:00:00Z',
        arrivalTime: '2023-10-28T13:00:00Z',
        status: 'Delayed',
        gate: 'A5',
    },
    {
        flightNumber: 'DL789',
        airline: 'Delta Airlines',
        origin: 'LAX - Los Angeles',
        destination: 'HND - Tokyo',
        departureTime: '2023-10-29T09:00:00Z',
        arrivalTime: '2023-10-30T14:00:00Z',
        status: 'On Time',
        gate: '101',
    },
    {
        flightNumber: 'UA101',
        airline: 'United Airlines',
        origin: 'SFO - San Francisco',
        destination: 'SIN - Singapore',
        departureTime: '2023-10-30T22:00:00Z',
        arrivalTime: '2023-11-01T06:00:00Z',
        status: 'Cancelled',
        gate: 'G2',
    },
];

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('query');

    if (!query) {
        return NextResponse.json(MOCK_FLIGHTS);
    }

    const filteredFlights = MOCK_FLIGHTS.filter((flight) =>
        flight.flightNumber.toLowerCase().includes(query.toLowerCase())
    );

    return NextResponse.json(filteredFlights);
}
