import type { JsonData } from 'pikaso'

import gig from './gig.json'
import pizza from './pizza.json'
import surf from './surf.json'

export interface Design {
  id: string
  name: string
  colors: string[]
  json: JsonData
}

/**
 * The templates of the editor on the home page.
 * Run `npm run posters` after a change to redraw their pictures
 */
export const designs = [
  {
    id: 'pizza',
    name: 'Pizza night',
    colors: ['#fff3dc', '#ffd23f', '#2a033a', '#0f7a4f', '#e8341c'],
    json: pizza
  },
  {
    id: 'surf',
    name: 'Surf school',
    colors: ['#ffffff', '#ffe45c', '#ff6545', '#0b3a4a', '#8fe3c0'],
    json: surf
  },
  {
    id: 'gig',
    name: 'Gig poster',
    colors: ['#ffe45c', '#ffffff', '#ff6545', '#8fe3c0', '#c7b0ff'],
    json: gig
  }
] as unknown as Design[]

/**
 * The rows that fill the gig poster
 */
export const tour = [
  { city: 'Lisbon', date: 'Fri 12 June', venue: 'Harbour Hall' },
  { city: 'Ghent', date: 'Sun 14 June', venue: 'The Old Mill' },
  { city: 'Malmö', date: 'Wed 17 June', venue: 'Dock 9' },
  { city: 'Turin', date: 'Sat 20 June', venue: 'Casa Verde' },
  { city: 'Frankfurt am Main', date: 'Tue 23 June', venue: 'The Long Room' },
  { city: 'Oslo', date: 'Fri 26 June', venue: 'Studio North' }
]

export const designSize = { width: 480, height: 600 }
