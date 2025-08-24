import { useEffect, useState } from "react";
import axios from "axios";
import './style.css';
const API_URL = "http://localhost:3000/superheroes";

const SuperheroesList = () => {
    const [superheroes, setSuperheroes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [name, setName] = useState("");
    const [superpower, setSuperpower] = useState("");
    const [humility, setHumility] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        fetchSuperheroes();
    }, []);

    const fetchSuperheroes = () => {
        axios.get(API_URL)
            .then((response) => {
                setSuperheroes(response.data);
                setLoading(false);
            })
            .catch((error) => {
                console.error('Error fetching superheroes:', error);
                setLoading(false);
            });
    };

    const addSuperhero = (e) => {
        e.preventDefault();
        setError("");

        if (!name || !superpower || !humility) {
            setError("Please fill in all fields");
            return;
        }
        const humilityScore = parseInt(humility, 10);
        if (isNaN(humilityScore) || humilityScore < 1 || humilityScore > 10) {
            setError("Humility must be a number between 1 and 10");
            return;
        }

        axios.post(API_URL, { name, superpower, humilityScore })
            .then((response) => {
                setSuperheroes([...superheroes, response.data]);
                setName("");
                setSuperpower("");
                setHumility("");
            })
            .catch((error) => {
                console.error("Error adding superhero", error);
                setError("Failed to add superhero");
                alert(error.response.request.response
                );
            });
    };

    if (loading) {
        return <div className="flex justify-center items-center h-screen text-xl">Loading...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-100 p-5">
            {/* Header */}
            <header className="bg-white shadow-md p-6 mb-8 rounded-lg">
                <h1 className="text-4xl font-bold text-center text-gray-800">Superheroes</h1>
            </header>

            {/* Add Superhero Form */}
            <div className="max-w-md mx-auto bg-white p-6 shadow-md rounded-lg mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Add a Superhero</h2>
                {error && <p className="text-red-500 mb-2">{error}</p>}
                <form onSubmit={addSuperhero} className="space-y-4">
                    <input
                        type="text"
                        placeholder="Superhero Name"
                        id="inputText"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 mb-4"
                    />
                    <input
                        type="text"
                        placeholder="Superpower"
                        id="inputText"
                        value={superpower}
                        onChange={(e) => setSuperpower(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 mb-4"
                    />
                    <input
                        type="text"
                        placeholder="Humility"
                        id="inputText"
                        value={humility}
                        onChange={(e) => setHumility(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 mb-4"
                    />
                    <button
                        type="submit"
                        className="w-full bg-white text-purple-600 border border-purple-600 py-2 rounded-lg hover:bg-purple-100 transition"
                    >
                        Add Superhero
                    </button>
                </form>
            </div>

            {/* Superheroes List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {superheroes.map((hero) => (
                    <div
                        key={hero.id}
                        className="bg-white shadow-lg rounded-lg p-6 transition transform hover:scale-105 border-l-4 border-purple-500"
                    >
                        <h2 className="text-2xl font-semibold text-gray-900">{hero.name}</h2>
                        <p className="text-gray-700">{hero.superpower}, Humility: {hero.humilityScore}</p>
                    </div>
                ))}
            </div>
        </div>

    );
};

export default SuperheroesList;
