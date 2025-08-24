import { Injectable } from '@nestjs/common';
import { CreateSuperheroDto } from './dto/create_superhero.dto';

export interface SuperHero {
    id: number;
    name: string;
    superpower: string;
    humilityScore: number;
}
@Injectable()
export class SuperheroesService {
    private superheroes: SuperHero[] = [];
    private idCounter = 1;

    addSuperhero(createSuperheroDto: CreateSuperheroDto) {
        const newHero = {
            id: this.idCounter++,
            ...createSuperheroDto,
        };
        this.superheroes.push(newHero);
        return newHero;
    }

    getSuperheroes() {
        return this.superheroes.sort((a, b) => b.humilityScore - a.humilityScore);
    }
}
