import type { CollectionConfig } from 'payload';

export const WorshipTracks: CollectionConfig = {
  slug: 'worship-tracks',
  admin: { useAsTitle: 'title' },
  access: { read: () => true },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'artist', type: 'text' },
    { name: 'durationSec', type: 'number' },
    { name: 'audioUrl', type: 'text', label: 'Mux / Cloudinary URL' },
    { name: 'videoUrl', type: 'text', label: '短视频版 URL（可选）' },
    { name: 'lyrics', type: 'richText' },
    {
      name: 'category',
      type: 'select',
      hasMany: true,
      options: ['morning', 'commute', 'work', 'sleep', 'family', 'sorrow', 'celebration'],
    },
    {
      name: 'status',
      type: 'select',
      options: ['draft', 'review', 'published'],
      defaultValue: 'draft',
    },
  ],
};
