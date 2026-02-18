"use client";

import { useState } from 'react';
import { getFlightData } from '../app/actions';

interface Flight {
    flightNumber: string;
    airline: string;
    origin: string;
    destination: string;
    departureTime: string;
    arrivalTime: string;
    status: string;
    gate: string;
    terminal: string;
}

export default function FlightSearch() {
    const [query, setQuery] = useState('');
    const [flight, setFlight] = useState<Flight | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query) return;

        setLoading(true);
        setError('');
        setFlight(null);

        try {
            const data = await getFlightData(query);

            if (!data || !data.data || data.data.length === 0) {
                setError('Flight not found. Please check the flight number.');
                return;
            }

            const flightData = data.data[0];

            // Map API response to Flight interface
            const mappedFlight: Flight = {
                flightNumber: flightData.flight.iata || flightData.flight.number,
                airline: flightData.airline.name,
                origin: `${flightData.departure.iata} - ${flightData.departure.airport}`,
                destination: `${flightData.arrival.iata} - ${flightData.arrival.airport}`,
                departureTime: flightData.departure.scheduled,
                arrivalTime: flightData.arrival.scheduled,
                status: flightData.flight_status.charAt(0).toUpperCase() + flightData.flight_status.slice(1),
                gate: flightData.departure.gate || 'TBD',
                terminal: flightData.departure.terminal || 'TBD'
            };

            setFlight(mappedFlight);
        } catch (err) {
            setError('An error occurred while fetching flight details.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString: string) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', timeZoneName: 'short' });
    };

    const calculateDuration = (start: string, end: string) => {
        if (!start || !end) return 'N/A';
        const startDate = new Date(start);
        const endDate = new Date(end);
        const diffMs = endDate.getTime() - startDate.getTime();
        if (diffMs < 0) return 'N/A';
        const diffHrs = Math.floor(diffMs / 3600000);
        const diffMins = Math.round(((diffMs % 3600000) / 60000));
        return `${diffHrs}h ${diffMins}m`;
    };

    const getStatusColor = (status: string) => {
        const s = status.toLowerCase();
        if (s === 'scheduled' || s === 'active' || s === 'landed') {
            return 'bg-green-500/20 text-green-300 border border-green-500/30';
        }
        if (s === 'cancelled') {
            return 'bg-red-500/20 text-red-300 border border-red-500/30';
        }
        return 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30';
    };

    const createGoogleCalendarUrl = (flight: Flight) => {
        const title = `Flight ${flight.flightNumber} (${flight.origin.split(' - ')[0]} -> ${flight.destination.split(' - ')[0]})`;

        // Helper to format date for Google Calendar (YYYYMMDDTHHMMSSZ)
        // Since we only have time strings in the current mock data, we'll assume today for the date
        // Ideally, the API should return full ISO timestamps.
        // For this demo, let's construct a date object using the time provided and current date

        const getIsoDateTime = (timeString: string) => {
            if (!timeString) return '';
            const date = new Date(timeString);
            return date.toISOString().replace(/-|:|\.\d\d\d/g, "");
        };

        const start = getIsoDateTime(flight.departureTime);
        const end = getIsoDateTime(flight.arrivalTime);

        const details = `Flight: ${flight.flightNumber}\nAirline: ${flight.airline}\nOrigin: ${flight.origin}\nDestination: ${flight.destination}\nTerminal: ${flight.terminal}\nGate: ${flight.gate}`;
        const location = `${flight.origin} to ${flight.destination}`;

        return `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${start}/${end}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}`;
    };

    return (
        <div className="w-full max-w-md mx-auto relative z-10">
            <form onSubmit={handleSearch} className="mb-8 relative">
                <label htmlFor="flight-search" className="mb-2 text-sm font-medium text-gray-200 sr-only">Search Flight</label>
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <svg className="w-4 h-4 text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
                        </svg>
                    </div>
                    <input
                        type="search"
                        id="flight-search"
                        className="block w-full p-4 pl-10 text-sm text-white border border-gray-600 rounded-2xl bg-white/10 backdrop-blur-md focus:ring-blue-500 focus:border-blue-500 placeholder-gray-400 shadow-lg transition-all duration-300 hover:bg-white/20"
                        placeholder="Search flight number (e.g., AA123)"
                        required
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    <button type="submit" className="text-white absolute right-2.5 bottom-2.5 bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-800 font-medium rounded-xl text-sm px-4 py-2 transition-colors duration-200">Search</button>
                </div>
            </form>

            {loading && (
                <div className="flex justify-center my-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                </div>
            )}

            {error && (
                <div className="p-4 mb-4 text-sm text-red-200 rounded-xl bg-red-900/50 backdrop-blur-sm border border-red-700/50" role="alert">
                    <span className="font-medium">Error:</span> {error}
                </div>
            )}

            {flight && !loading && (
                <a
                    href={createGoogleCalendarUrl(flight)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block group cursor-pointer"
                >
                    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 text-white shadow-2xl transition-all duration-500 animate-fade-in-up group-hover:bg-white/20 group-hover:scale-[1.02]">
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-cyan-200">{flight.flightNumber}</h2>
                                <p className="text-gray-300 text-sm tracking-widest uppercase">{flight.airline}</p>
                            </div>
                            <div className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${getStatusColor(flight.status)}`}>
                                {flight.status}
                            </div>
                        </div>

                        <div className="flex justify-between items-center mb-8 relative">
                            {/* Connector Line */}
                            <div className="absolute top-1/2 left-10 right-10 h-0.5 bg-gradient-to-r from-transparent via-gray-500/50 to-transparent -translate-y-1/2"></div>
                            {/* Plane Icon */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-900 p-1.5 rounded-full border border-gray-600 group-hover:bg-gray-800 transition-colors">
                                <svg className="w-4 h-4 text-blue-400 rotate-90" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"></path></svg>
                            </div>

                            <div className="text-left relative z-10 w-1/3">
                                <p className="text-2xl font-bold">{flight.origin.split(' - ')[0]}</p>
                                <p className="text-xs text-gray-400 truncate">{flight.origin.split(' - ')[1]}</p>
                                <p className="text-lg font-medium mt-1 text-blue-200">{formatDate(flight.departureTime)}</p>
                            </div>

                            <div className="text-center relative z-10 w-1/3 pt-6">
                                <p className="text-xs text-gray-500 font-mono">{calculateDuration(flight.departureTime, flight.arrivalTime)}</p>
                            </div>

                            <div className="text-right relative z-10 w-1/3">
                                <p className="text-2xl font-bold">{flight.destination.split(' - ')[0]}</p>
                                <p className="text-xs text-gray-400 truncate">{flight.destination.split(' - ')[1]}</p>
                                <p className="text-lg font-medium mt-1 text-blue-200">{formatDate(flight.arrivalTime)}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                            <div className="bg-white/5 rounded-xl p-3 text-center group-hover:bg-white/10 transition-colors">
                                <p className="text-xs text-gray-400 uppercase tracking-widest">Gate</p>
                                <p className="text-xl font-semibold">{flight.gate}</p>
                            </div>
                            <div className="bg-white/5 rounded-xl p-3 text-center group-hover:bg-white/10 transition-colors">
                                <p className="text-xs text-gray-400 uppercase tracking-widest">Terminal</p>
                                <p className="text-xl font-semibold">{flight.terminal}</p>
                            </div>
                        </div>
                    </div>
                </a>
            )}
        </div>
    );
}
