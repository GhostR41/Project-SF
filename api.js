// API Utilities for Ferrari Fan Website

const OPENF1_BASE = 'https://api.openf1.org/v1';
const JOLPICA_BASE = 'https://api.jolpica.net/ergast/f1'; // Ergast compatible

export async function fetchLatestSession() {
    try {
        const response = await fetch(`${OPENF1_BASE}/sessions?latest=true`);
        const sessions = await response.json();
        return sessions[0];
    } catch (error) {
        console.error('Error fetching latest session:', error);
        return null;
    }
}

export async function fetchDriverStandings() {
    try {
        const response = await fetch(`${JOLPICA_BASE}/current/driverStandings.json`);
        const data = await response.json();
        return data.MRData.StandingsTable.StandingsLists[0].DriverStandings;
    } catch (error) {
        console.error('Error fetching driver standings:', error);
        return [];
    }
}

export async function fetchConstructorStandings() {
    try {
        const response = await fetch(`${JOLPICA_BASE}/current/constructorStandings.json`);
        const data = await response.json();
        return data.MRData.StandingsTable.StandingsLists[0].ConstructorStandings;
    } catch (error) {
        console.error('Error fetching constructor standings:', error);
        return [];
    }
}

export async function fetchLatestRaceResults() {
    try {
        const response = await fetch(`${JOLPICA_BASE}/current/last/results.json`);
        const data = await response.json();
        return data.MRData.RaceTable.Races[0];
    } catch (error) {
        console.error('Error fetching latest race results:', error);
        return null;
    }
}

export async function fetchCarData(sessionKey, driverNumber) {
    try {
        // Fetching the most recent telemetry entry for the driver
        const response = await fetch(`${OPENF1_BASE}/car_data?session_key=${sessionKey}&driver_number=${driverNumber}&latest=true`);
        const data = await response.json();
        return data[0];
    } catch (error) {
        console.error(`Error fetching car data for driver ${driverNumber}:`, error);
        return null;
    }
}
