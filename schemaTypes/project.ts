export default {
  name: 'project',
  title: 'Mes Projets',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Titre du projet',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'thumbnail',
      title: 'Image Aperçu (Card)',
      type: 'image',
      options: { hotspot: true },
    },
    {
      name: 'category',
      title: 'Catégorie',
      type: 'string',
      options: {
        list: [
          { title: 'Web Development', value: 'web' },
          { title: 'Mobile App', value: 'mobile' },
          { title: 'Design', value: 'design' },
        ],
      },
    },
    {
      name: 'tags',
      title: 'Technologies (ex: React, Nextjs)',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    },
    {
      name: 'description',
      title: 'Description courte',
      type: 'text',
      description: 'Affichée sur la page d’accueil',
    },
    {
      name: 'content',
      title: 'Détails du projet',
      type: 'array',
      of: [{ type: 'block' }, { type: 'image' }],
      description: 'Le contenu complet qui s’affiche sur la page dédiée',
    },
    {
      name: 'link',
      title: 'Lien du projet (URL)',
      type: 'url',
    },
    {
      name: 'github',
      title: 'Lien GitHub',
      type: 'url',
    },
  ],
};