const API_KEY = import.meta.env.VITE_RAWG_API_KEY;
const BASE_URL = 'https://api.rawg.io/api';

export const fetchGenres = async () => {
    try {
        const response = await fetch(`${BASE_URL}/genres?key=${API_KEY}&ordering=-games_count&page_size=80`);
        if (!response.ok) throw new Error('Failed to fetch genres');
        const data = await response.json();

        return data.results.map(g => ({
            id: g.slug,
            label: g.name,
            image: g.image_background,
            type: 'genres'
        }));
    } catch (error) {
        console.error("Error fetching genres:", error);
        return [];
    }
};

export const fetchTags = async () => {
    try {
        // Fetch top 80 popular tags
        const response = await fetch(`${BASE_URL}/tags?key=${API_KEY}&page_size=80&ordering=-games_count`);
        if (!response.ok) throw new Error('Failed to fetch tags');
        const data = await response.json();

        return data.results.map(tag => ({
            id: tag.slug,
            label: tag.name,
            type: 'tags'
        }));
    } catch (error) {
        console.error("Error fetching tags:", error);
        return [];
    }
};

export const fetchParentPlatforms = async () => {
    try {
        const response = await fetch(`${BASE_URL}/platforms/lists/parents?key=${API_KEY}`);
        if (!response.ok) throw new Error('Failed to fetch platforms');
        const data = await response.json();

        return data.results.map(p => ({
            id: p.id,
            label: p.name,
            type: 'platform'
        }));
    } catch (error) {
        console.error("Error fetching platforms:", error);
        return [];
    }
};

export const fetchGames = async (genres = [], tags = [], platforms = [], page = 1) => {
    try {
        const params = new URLSearchParams({
            key: API_KEY,
            ordering: '-added',
            page_size: '20',
            page: page.toString()
        });

        if (genres.length > 0) params.append('genres', genres.join(','));
        if (tags.length > 0) params.append('tags', tags.join(','));
        if (platforms.length > 0) params.append('parent_platforms', platforms.join(','));

        const response = await fetch(`${BASE_URL}/games?${params.toString()}`);

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();

        // Normalize data
        return data.results.map(game => ({
            id: game.id,
            title: game.name,
            image: game.background_image,
            genres: game.genres ? game.genres.map(g => g.slug) : [],
            genreNames: game.genres ? game.genres.map(g => g.name) : [],
            rating: game.rating || 0,
            metacritic: game.metacritic,
            released: game.released,
            slug: game.slug,
            description: `Lançado: ${game.released?.split('-')[0] || 'N/A'} • Rating: ${game.rating || 'N/A'}`
        }));
    } catch (error) {
        console.error("Error fetching games:", error);
        return [];
    }
};
