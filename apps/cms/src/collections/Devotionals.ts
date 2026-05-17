import type { CollectionConfig } from 'payload';

export const Devotionals: CollectionConfig = {
  slug: 'devotionals',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'publishDate', 'status'] },
  access: { read: () => true },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'publishDate', type: 'date', required: true, admin: { date: { pickerAppearance: 'dayOnly' } } },
    { name: 'scripture', type: 'textarea', label: '今日金句' },
    { name: 'scriptureRef', type: 'text', label: '经文出处' },
    { name: 'body', type: 'richText', label: '默想正文' },
    { name: 'prayer', type: 'textarea', label: '引导祷告' },
    {
      name: 'tags',
      type: 'array',
      fields: [{ name: 'tag', type: 'text' }],
    },
    {
      name: 'mood',
      type: 'select',
      label: '适配情绪',
      hasMany: true,
      options: ['anxious', 'grateful', 'sad', 'joyful', 'lonely', 'hopeful'],
    },
    {
      name: 'status',
      type: 'select',
      options: ['draft', 'review', 'published'],
      defaultValue: 'draft',
    },
  ],
};
