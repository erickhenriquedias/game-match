export const GENRES = [
    // Genres
    { id: 'rpg', label: 'RPG', type: 'genres' },
    { id: 'shooter', label: 'FPS', type: 'genres' },
    { id: 'action', label: 'Ação', type: 'genres' },
    { id: 'adventure', label: 'Aventura', type: 'genres' },
    { id: 'strategy', label: 'Estratégia', type: 'genres' },
    { id: 'indie', label: 'Indie', type: 'genres' },
    { id: 'racing', label: 'Corrida', type: 'genres' },
    { id: 'sports', label: 'Esportes', type: 'genres' },
    { id: 'simulation', label: 'Simulação', type: 'genres' },
    { id: 'puzzle', label: 'Puzzle', type: 'genres' },
    { id: 'arcade', label: 'Arcade', type: 'genres' },
    { id: 'fighting', label: 'Luta', type: 'genres' },
];

export const getGenreType = (id) => {
    const item = GENRES.find(g => g.id === id);
    // If found in static list, return its type ('genres').
    // If NOT found, assume it is a dynamic 'tag' from the API.
    return item ? item.type : 'tags';
};
