import { Controller, Get, Post, Body } from '@nestjs/common';
import { SuperheroesService } from './superheroes.service';
import { CreateSuperheroDto } from './dto/create_superhero.dto';
@Controller('superheroes')
export class SuperheroesController {
    constructor(private readonly superheroesService: SuperheroesService) {}

    @Post()
    addSuperhero(@Body() createSuperheroDto: CreateSuperheroDto) {
        return this.superheroesService.addSuperhero(createSuperheroDto);
    }

    @Get()
    getSuperheroes() {
        return this.superheroesService.getSuperheroes();
    }
}
