import * as migration_20261225_192705_initial from './20261225_192705_initial';
import * as migration_20261225_200652_mapa_i_biografije from './20261225_200652_mapa_i_biografije';
import * as migration_20261225_205131_portreti_lekara from './20261225_205131_portreti_lekara';
import * as migration_20261227_180222_verzija_9 from './20261227_180222_verzija_9';

export const migrations = [
  {
    up: migration_20261225_192705_initial.up,
    down: migration_20261225_192705_initial.down,
    name: '20261225_192705_initial',
  },
  {
    up: migration_20261225_200652_mapa_i_biografije.up,
    down: migration_20261225_200652_mapa_i_biografije.down,
    name: '20261225_200652_mapa_i_biografije',
  },
  {
    up: migration_20261225_205131_portreti_lekara.up,
    down: migration_20261225_205131_portreti_lekara.down,
    name: '20261225_205131_portreti_lekara',
  },
  {
    up: migration_20261227_180222_verzija_9.up,
    down: migration_20261227_180222_verzija_9.down,
    name: '20261227_180222_verzija_9'
  },
];
