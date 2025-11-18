// Importe les données des artisans depuis le fichier JSON.
import artisanData from '../assets/datas.json';

// Définit l'interface pour un artisan, spécifiant les types de chaque propriété.
export interface Artisan {
    id: string;
    name: string;
    specialty: string;
    note: string;
    location: string;
    top: boolean; // Indique si l'artisan est un "Top Artisan".
    category: string;
}

// Crée un tableau de tous les artisans, en typant les données importées avec l'interface Artisan.
const allArtisans: Artisan[] = artisanData as Artisan[];

// Filtre le tableau 'allArtisans' pour ne conserver que les artisans marqués comme 'top'.
const topArtisans: Artisan[] = allArtisans.filter(artisan => artisan.top == true);

// Exporte les deux tableaux, 'allArtisans' et 'topArtisans', pour qu'ils puissent être utilisés dans d'autres parties de l'application.
export { allArtisans, topArtisans };
