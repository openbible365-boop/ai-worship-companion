import type { CollectionConfig } from 'payload';

export const PodcastEpisodes: CollectionConfig = {
  slug: 'podcast-episodes',
  admin: { useAsTitle: 'title' },
  access: { read: () => true },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true },
    { name: 'episodeNumber', type: 'number' },
    { name: 'durationSec', type: 'number' },
    { name: 'audioUrl', type: 'text', label: 'Mux 音频 URL' },
    { name: 'videoUrl', type: 'text', label: '视频版 URL（可选）' },
    { name: 'transcript', type: 'richText', label: '文字稿（听/读/看 三态）' },
    { name: 'aiSummary', type: 'textarea', label: 'AI 摘要' },
    {
      name: 'chapters',
      type: 'array',
      label: '章节',
      fields: [
        { name: 'startSec', type: 'number' },
        { name: 'title', type: 'text' },
      ],
    },
    { name: 'publishDate', type: 'date' },
    {
      name: 'status',
      type: 'select',
      options: ['draft', 'review', 'published'],
      defaultValue: 'draft',
    },
  ],
};
