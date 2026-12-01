import * as migration_20261201_100528_initial from './20261201_100528_initial';
import * as migration_20261201_124435_machines from './20261201_124435_machines';

export const migrations = [
  {
    up: migration_20261201_100528_initial.up,
    down: migration_20261201_100528_initial.down,
    name: '20261201_100528_initial',
  },
  {
    up: migration_20261201_124435_machines.up,
    down: migration_20261201_124435_machines.down,
    name: '20261201_124435_machines'
  },
];
