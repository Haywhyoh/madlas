import * as migration_20261201_100528_initial from './20261201_100528_initial';

export const migrations = [
  {
    up: migration_20261201_100528_initial.up,
    down: migration_20261201_100528_initial.down,
    name: '20261201_100528_initial'
  },
];
