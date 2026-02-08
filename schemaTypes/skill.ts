
export default {
  name: 'skill',
  title: 'Compétences',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Nom de la technologie',
      type: 'string',
    },
    {
      name: 'icon',
      title: 'Icône (SVG ou Image)',
      type: 'image',
    },
    {
      name: 'level',
      title: 'Niveau (0 à 100)',
      type: 'number',
    },
    {
      name: 'category',
      title: 'Catégorie',
      type: 'string',
      options: {
        list: ['Frontend', 'Backend', 'Tools', 'Design'],
      },
    },
  ],
};