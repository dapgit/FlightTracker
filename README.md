# Flight Tracker App

A modern, real-time flight tracking application built with Next.js and Tailwind CSS.

## Features

- **Real-time Flight Status**: Search for flights by flight number (e.g., AA123) to get instant status updates.
- **Detailed Information**: View departure and arrival times, locations, terminals, and gates.
- **Visual Flight Path**: Intuitive visualization of the flight journey with a dynamic progress indicator.
- **Calendar Integration**: **[NEW]** Click on any flight card to automatically create a Google Calendar event with all flight details pre-filled.
- **Responsive Design**: precise and beautiful UI that works on all devices.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Iconography**: SVG Icons
- **Data Source**: [Aviationstack API](https://aviationstack.com/)

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v18 or higher)
- npm (or yarn/pnpm)

You will also need an API key from [Aviationstack](https://aviationstack.com/).

## Installation

1. **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd flight-tracker
    ```

2. **Install dependencies:**

    ```bash
    npm install
    ```

3. **Configure Environment Variables:**
    Create a `.env.local` file in the root directory and add your Aviationstack API key:

    ```bash
    AVIATION_STACK_KEY=your_api_key_here
    ```

4. **Run the development server:**

    ```bash
    npm run dev
    ```

5. **Open the app:**
    Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. Enter a valid IATA flight number (e.g., `AA123`, `BA456`) in the search bar.
2. Click "Search" or press Enter.
3. The flight details card will appear below.
4. **Click the card** to add the flight to your Google Calendar.

## File Structure

- `src/app`: Application routes and server actions.
- `src/components`: Reusable UI components (e.g., `FlightSearch.tsx`).
- `public`: Static assets.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
