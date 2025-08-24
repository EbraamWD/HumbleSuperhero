import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SuperheroesController } from './superheroes/superheroes.controller';
import { SuperheroesModule } from './superheroes/superheroes.module';
import { SuperheroesService } from './superheroes/superheroes.service';

@Module({
  imports: [SuperheroesModule],
  controllers: [AppController, SuperheroesController],
  providers: [AppService, SuperheroesService],
})
export class AppModule {}
