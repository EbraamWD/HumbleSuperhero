import axios from "axios";

const apiUrl = "http://localhost:3000/superheroes";


export const getSuperheroes = async () => {
    const response = await axios.get(apiUrl);
    return response.data;
};

export const addSuperhero = async (superhero) => {
    const response = await axios.post(apiUrl, superhero);
    return response.data;
};