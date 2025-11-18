import artisanData from '../assets/datas.json';

export interface Artisan {
    id: string;
    name: string;
    specialty: string;
    note: string;
    location: string;
    top: boolean;
    category: string;
}

const allArtisans: Artisan[] = artisanData as Artisan[];

const topArtisans: Artisan[] = allArtisans.filter(artisan => artisan.top == true);

export { allArtisans, topArtisans };