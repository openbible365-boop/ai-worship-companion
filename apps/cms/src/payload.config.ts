import { postgresAdapter } from '@payloadcms/db-postgres';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import { buildConfig } from 'payload';

import { Devotionals } from './collections/Devotionals';
import { WorshipTracks } from './collections/WorshipTracks';
import { Nations } from './collections/Nations';
import { PodcastEpisodes } from './collections/PodcastEpisodes';
import { BlogPosts } from './collections/BlogPosts';
import { Media } from './collections/Media';
import { Users } from './collections/Users';

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: '· WAW CMS',
    },
  },
  collections: [
    Users,
    Media,
    Devotionals,
    WorshipTracks,
    Nations,
    PodcastEpisodes,
    BlogPosts,
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'dev-secret-change-me',
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  cors: [process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'],
  typescript: {
    outputFile: '../../packages/types/src/payload-generated.ts',
  },
});
