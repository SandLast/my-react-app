import { useState, useEffect } from "react";

function App() {
    const [search, setSearch] = useState(""); // search input
    const [games, setGames] = useState([]);   // games from backend
    const API_URL = "https://game-backend-0xyv.onrender.com"; // Render backend URL

    // Fetch games from backend whenever search changes
    useEffect(() => {
        const fetchGames = async () => {
            try {
                const res = await fetch(`${API_URL}/list?search=${encodeURIComponent(search)}`);
                if (!res.ok) throw new Error("Network response was not ok");
                const data = await res.json();
                setGames(data);
            } catch (err) {
                console.error("Fetch error:", err);
                setGames([]); // Clear list on error
            }
        };

        fetchGames();
    }, [search]);

    return (
        <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
            <h1>Game List</h1>

            {/* Search input */}
            <input
                type="text"
                placeholder="Search for a game..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                    padding: "0.5rem",
                    width: "300px",
                    marginBottom: "1rem",
                    fontSize: "1rem",
                }}
            />

            {/* Game list */}
            <ul>
                {games.length > 0 ? (
                    games.map((game) => (
                        <li key={game.id} style={{ margin: "0.5rem 0" }}>
                            {game.name}
                        </li>
                    ))
                ) : (
                    <li>No games found...</li>
                )}
            </ul>
        </div>
    );
}

export default App;
