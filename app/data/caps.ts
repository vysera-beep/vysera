export interface Cap {
  id: string
  slug: string
  dropNumber: string
  name: string
  tagline: string
  story: string
  details: {
    label: string
    value: string
  }[]
  video: string
  image: string
  status: 'coming-soon'
  featured?: boolean
}

export const caps: Cap[] = [
  {
    id: 'cap-01',
    slug: 'noir-edition',
    dropNumber: '01 / 06',
    name: 'Noir Edition',
    tagline: 'Darkness, refined.',
    story:
      'The Noir Edition emerged from a single obsession: what happens when you remove everything that is not essential. Midnight wool. Unstructured crown. A silhouette that speaks before you do.',
    details: [
      { label: 'Material', value: '100% Merino Wool' },
      { label: 'Fit', value: 'Unstructured, Low Profile' },
      { label: 'Brim', value: 'Flat, Unsewn Edge' },
      { label: 'Edition', value: 'Limited — 1–5 Units' },
    ],
    video: '/videos/caps/cap-01.mp4',
    image: '/images/caps/cap-01.png',
    status: 'coming-soon',
    featured: false,
  },
  {
    id: 'cap-02',
    slug: 'stone-archive',
    dropNumber: '02 / 06',
    name: 'Stone Archive',
    tagline: 'Worn by those who know.',
    story:
      'Stone Archive pulls from the architecture of brutalist structures — heavy, intentional, unapologetic. The colourway was mixed across fourteen rounds before it was right. Some things cannot be rushed.',
    details: [
      { label: 'Material', value: 'Washed Cotton Canvas' },
      { label: 'Fit', value: 'Structured, Mid Profile' },
      { label: 'Brim', value: 'Curved, Pre-Shaped' },
      { label: 'Edition', value: 'Limited — 1–5 Units' },
    ],
    video: '/videos/caps/cap-02.mp4',
    image: '/images/caps/cap-02.png',
    status: 'coming-soon',
    featured: false,
  },
  {
    id: 'cap-03',
    slug: 'ivory-standard',
    dropNumber: '03 / 06',
    name: 'Ivory Standard',
    tagline: 'The quiet statement.',
    story:
      'Off-white is not white. The difference is everything. Ivory Standard was built for those who understand that restraint is its own form of power. Clean lines, clean conscience.',
    details: [
      { label: 'Material', value: 'Organic Cotton Twill' },
      { label: 'Fit', value: 'Unstructured, Mid Profile' },
      { label: 'Brim', value: 'Flat, Raw Edge' },
      { label: 'Edition', value: 'Limited — 1–5 Units' },
    ],
    video: '/videos/caps/cap-03.mp4',
    image: '/images/caps/cap-03.png',
    status: 'coming-soon',
    featured: false,
  },
  {
    id: 'cap-04',
    slug: 'deep-field',
    dropNumber: '04 / 06',
    name: 'Deep Field',
    tagline: 'Born from distance.',
    story:
      'Named after the astronomical image that revealed a universe hiding in darkness. Deep Field is a cap for those who look further. Dense wool felt, sealed construction, an interior that only you will know about.',
    details: [
      { label: 'Material', value: 'Boiled Wool Felt' },
      { label: 'Fit', value: 'Structured, High Profile' },
      { label: 'Brim', value: 'Flat, Reinforced' },
      { label: 'Edition', value: 'Limited — 1–5 Units' },
    ],
    video: '/videos/caps/cap-04.mp4',
    image: '/images/caps/cap-04.png',
    status: 'coming-soon',
    featured: false,
  },
  {
    id: 'cap-05',
    slug: 'ash-study',
    dropNumber: '05 / 06',
    name: 'Ash Study',
    tagline: 'After the fire, the form.',
    story:
      'Ash Study is the most considered piece in the first collection. The colourway evolved from attempts to capture the precise tone of volcanic ash at first light. Seven samples. One result.',
    details: [
      { label: 'Material', value: 'Recycled Poly-Wool Blend' },
      { label: 'Fit', value: 'Unstructured, Low Profile' },
      { label: 'Brim', value: 'Curved, Soft' },
      { label: 'Edition', value: 'Limited — 1–5 Units' },
    ],
    video: '/videos/caps/cap-05.mp4',
    image: '/images/caps/cap-05.png',
    status: 'coming-soon',
    featured: false,
  },
  {
    id: 'cap-06',
    slug: 'obsidian-archive',
    dropNumber: '06 / 06',
    name: 'Obsidian Archive',
    tagline: "The collector's piece.",
    story:
      'The final drop of the first collection and the rarest. Obsidian Archive is a piece for those who collect with intention. Volcanic stone colourway, interior archival numbering, and a construction that will outlive the trend cycle by decades.',
    details: [
      { label: 'Material', value: 'Heavy Wool Melton' },
      { label: 'Fit', value: 'Structured, Mid Profile' },
      { label: 'Brim', value: 'Flat, Lacquered' },
      { label: 'Edition', value: 'Limited — 1–5 Units' },
    ],
    video: '/videos/caps/cap-06.mp4',
    image: '/images/caps/cap-06.png',
    status: 'coming-soon',
    featured: true,
  },
]
