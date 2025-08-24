import { SuperheroesService } from "src/superheroes/superheroes.service";

describe('SuperheroesService', () => {
    let service: SuperheroesService;

    beforeEach(() => {
        service = new SuperheroesService();
    });

    it('should add a new superhero', () => {
        const hero = { name: 'SuperMira', superpower: 'Beautifullness', humilityScore: 10};
        const result = service.addSuperhero(hero);
        expect(result).toHaveProperty('id');
        expect(result.name).toBe('SuperMira');
    });

    it('should return superheroes sorted by humility score descending', () => {
        service.addSuperhero({ name: 'sh1', superpower: 'flight', humilityScore: 5});
        service.addSuperhero({ name: 'sh2', superpower: 'invisibility', humilityScore: 8});
        const heroes = service.getSuperheroes();
        expect(heroes[0].name).toBe('sh2');
    })
})