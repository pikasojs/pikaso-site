import type { JsonData } from 'pikaso'

import cat from './cat.json'
import listing from './listing.json'
import story from './story.json'
import thumbnail from './thumbnail.json'

export interface Design {
  id: string
  name: string

  /**
   * What the picture of the design shows
   */
  description: string
  width: number
  height: number
  colors: string[]
  json: JsonData
}

/**
 * The templates of the editor on the home page.
 * Run `npm run pictures` after a change to redraw their pictures
 */
export const designs = [
  {
    id: 'cat',
    name: 'Instagram ad',
    description:
      'An ad with a cat in sunglasses and the title Nine lives. Zero meetings.',
    width: 480,
    height: 600,
    colors: ['#ff5c93', '#8f6bff', '#ffe03b', '#ffffff', '#160b1c'],
    json: cat
  },
  {
    id: 'thumbnail',
    name: 'YouTube thumbnail',
    description: 'A YouTube thumbnail: a $1 burger against a $1,000 burger',
    width: 768,
    height: 432,
    colors: ['#ffffff', '#ff2d2d', '#ffd21a', '#1450f5', '#0a0a0a'],
    json: thumbnail
  },
  {
    id: 'listing',
    name: 'Instagram post',
    description:
      'A post for a house that is for sale, with its price and facts',
    width: 480,
    height: 600,
    colors: ['#13233a', '#ffc845', '#1f8a5b', '#d9472b', '#ffffff'],
    json: listing
  },
  {
    id: 'story',
    name: 'Travel story',
    description:
      'A story with a surfer and the title 5 beaches nobody tells you about',
    width: 360,
    height: 640,
    colors: ['#ffffff', '#ffe45c', '#ff6545', '#0b3a4a', '#8fe3c0'],
    json: story
  }
] as unknown as Design[]

/**
 * The homes that fill the listing. The keys are the ids of its shapes
 */
export const homes = [
  {
    photo: '/images/house.webp',
    status: 'Just listed',
    price: '$2,480,000',
    address: '14 Old Grove Lane, Austin',
    beds: '4 beds',
    baths: '3 baths',
    area: '3,240 sq ft'
  },
  {
    photo: '/images/villa.webp',
    status: 'Open house Sunday',
    price: '$3,950,000',
    address: '208 Shoreline Drive, Miami',
    beds: '5 beds',
    baths: '4 baths',
    area: '4,610 sq ft'
  },
  {
    photo: '/images/pool.webp',
    status: 'Sold in 9 days',
    price: '$5,125,000',
    address: '31 Harbor Point, San Diego',
    beds: '6 beds',
    baths: '5 baths',
    area: '5,880 sq ft'
  }
]
