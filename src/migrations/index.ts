import * as migration_20261201_100528_initial from './20261201_100528_initial';
import * as migration_20261201_124435_machines from './20261201_124435_machines';
import * as migration_20261201_132819_projects_gallery_videos from './20261201_132819_projects_gallery_videos';
import * as migration_20261201_134759_posts_blog from './20261201_134759_posts_blog';

export const migrations = [
  {
    up: migration_20261201_100528_initial.up,
    down: migration_20261201_100528_initial.down,
    name: '20261201_100528_initial',
  },
  {
    up: migration_20261201_124435_machines.up,
    down: migration_20261201_124435_machines.down,
    name: '20261201_124435_machines',
  },
  {
    up: migration_20261201_132819_projects_gallery_videos.up,
    down: migration_20261201_132819_projects_gallery_videos.down,
    name: '20261201_132819_projects_gallery_videos',
  },
  {
    up: migration_20261201_134759_posts_blog.up,
    down: migration_20261201_134759_posts_blog.down,
    name: '20261201_134759_posts_blog'
  },
];
