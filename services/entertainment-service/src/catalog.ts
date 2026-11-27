import { jokes, movies, quotes, recipes } from './data/entertainment.data.js';

export const ENTERTAINMENT_CATALOG = [
  { name: 'jokes', label: 'Jokes', category: 'Entertainment & Fun', description: 'Large 60-joke collection across programming, tech, dad, pun, science, and general categories.', endpoint: '/api/v1/entertainment/jokes', count: jokes.length, fields: Object.keys(jokes[0]), sampleQuery: '/api/v1/entertainment/jokes/random?category=programming&count=3' },
  { name: 'quotes', label: 'Quotes', category: 'Entertainment & Fun', description: 'Programming and design quotes with author and category.', endpoint: '/api/v1/entertainment/quotes', count: quotes.length, fields: Object.keys(quotes[0]), sampleQuery: '/api/v1/entertainment/quotes/random' },
  { name: 'movies', label: 'Movies', category: 'Entertainment & Fun', description: 'Film catalog with genre, release year, rating, and poster URLs.', endpoint: '/api/v1/entertainment/movies', count: movies.length, fields: Object.keys(movies[0]), sampleQuery: '/api/v1/entertainment/movies?genre=sci-fi' },
  { name: 'recipes', label: 'Recipes', category: 'Entertainment & Fun', description: 'Food recipes with cuisine, prep/cook time, calories, and difficulty.', endpoint: '/api/v1/entertainment/recipes', count: recipes.length, fields: Object.keys(recipes[0]), sampleQuery: '/api/v1/entertainment/recipes?difficulty=easy' },
];
