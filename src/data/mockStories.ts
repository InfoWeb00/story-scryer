export interface TimelineEvent {
  id: string;
  time: string;
  emoji: string;
  event: string;
  isActive?: boolean;
}

export interface Story {
  id: string;
  childName: string;
  childAge: number;
  wish: string;
  wishQuote: string;
  heroImage: string;
  location: string;
  sponsor: string;
  sponsorTagline: string;
  timeline: TimelineEvent[];
}

const base = import.meta.env.BASE_URL;

export const mockStories: Story[] = [
  {
    id: 'leo-superhero',
    childName: 'Leo',
    childAge: 7,
    wish: 'To be a superhero for a day',
    wishQuote: '"When I grow up, I want to save everyone — but today, I already am."',
    heroImage: `${base}heroes/leo.jpg`,
    location: 'Gotham City Experience Center, Chicago, IL',
    sponsor: 'Acme Corp.',
    sponsorTagline: 'Thank you for keeping the magic alive.',
    timeline: [
      { id: 't1', time: '08:00 AM', emoji: '🌅', event: 'Leo wakes up to find a hand-delivered superhero invitation at his door' },
      { id: 't2', time: '10:30 AM', emoji: '🏙️', event: 'Motorcade escort through downtown — the whole city knows his name today!', isActive: true },
      { id: 't3', time: '02:00 PM', emoji: '🔥', event: 'Leo "rescues" a building with the real fire department — full gear included' },
      { id: 't4', time: '04:30 PM', emoji: '🏆', event: 'City-wide ceremony: Official "Key to the City" presented by the mayor' },
    ],
  },
  {
    id: 'amara-popstar',
    childName: 'Amara',
    childAge: 9,
    wish: 'To meet her favorite pop star',
    wishQuote: '"Her music got me through every hospital night. Today, I finally get to say thank you."',
    heroImage: `${base}heroes/amara.jpg`,
    location: 'Madison Square Garden, New York, NY',
    sponsor: 'Harmony Health Group',
    sponsorTagline: 'Because every child deserves a standing ovation.',
    timeline: [
      { id: 't5', time: '09:00 AM', emoji: '✈️', event: 'Private jet departure from home — Amara\'s first time flying!' },
      { id: 't6', time: '01:00 PM', emoji: '💅', event: 'Glamour session: full makeover with the tour\'s hair & makeup team', isActive: true },
      { id: 't7', time: '05:00 PM', emoji: '🌟', event: 'Backstage meet & greet: 30 minutes with the star, photos & a signed guitar' },
      { id: 't8', time: '07:30 PM', emoji: '🎶', event: 'Front-row seats for the full concert — dedicated shoutout from the stage' },
    ],
  },
  {
    id: 'noah-racecar',
    childName: 'Noah',
    childAge: 6,
    wish: 'To be a real race car driver',
    wishQuote: '"I told the doctors I\'d be racing soon. Today, I\'m proving it."',
    heroImage: `${base}heroes/noah.jpg`,
    location: 'Daytona International Speedway, Daytona, FL',
    sponsor: 'FastTrack Industries',
    sponsorTagline: 'Full speed ahead for every dream.',
    timeline: [
      { id: 't9', time: '07:00 AM', emoji: '🏁', event: 'Sunrise arrival at the speedway — Noah gets his official race bib' },
      { id: 't10', time: '10:00 AM', emoji: '🏎️', event: 'Behind the wheel! Noah drives a junior race car at 40mph', isActive: true },
      { id: 't11', time: '02:00 PM', emoji: '🚀', event: 'Passenger lap at full speed with a pro driver — 180 mph!' },
      { id: 't12', time: '04:00 PM', emoji: '🥇', event: 'Trophy ceremony: "Youngest Driver of the Day" award' },
    ],
  },
];
