import type { CollectionConfig } from 'payload';

export const Nations: CollectionConfig = {
  slug: 'nations',
  admin: { useAsTitle: 'name' },
  access: { read: () => true },
  fields: [
    { name: 'name', type: 'text', required: true, label: '国家名（中文）' },
    { name: 'nameEn', type: 'text', label: '国家名（英文）' },
    { name: 'isoCode', type: 'text', label: 'ISO 3166-1 alpha-2' },
    { name: 'weekOf', type: 'date', label: '本周日期（每周一）' },
    { name: 'briefing', type: 'richText', label: '背景简报' },
    {
      name: 'prayerPoints',
      type: 'array',
      label: '代祷要点',
      fields: [{ name: 'point', type: 'textarea' }],
    },
    { name: 'aiGeneratedBriefing', type: 'checkbox', defaultValue: false },
  ],
};
