import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { Event } from './models/Event';

dotenv.config();

/**
 * Seeds starter community events with dates relative to "now", so the
 * Upcoming Events page is never empty on a fresh deployment.
 * Safe to run repeatedly: existing titles are updated, not duplicated.
 * Run with: npm run seed
 */

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;

const daysFromNow = (days: number, hour: number, minute = 0) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(hour, minute, 0, 0);
  return date;
};

const creator = {
  creatorEmail: 'hello@togetherwe.org.bd',
  creatorName: 'TogetherWe Community',
};

const seedEvents = [
  {
    title: 'Winter Clothes Distribution',
    description:
      'Help us distribute warm winter clothes to families in Mirpur 10 who need them most. Volunteers will sort donations, set up stalls, and hand out clothes, blankets and socks. Please arrive 30 minutes early for a short briefing. Together, we can make sure nobody in our neighbourhood faces the cold alone.',
    eventType: 'Donation',
    thumbnail: img('photo-1532629345422-7515f3d16bb6'),
    location: 'Mirpur 10, Dhaka',
    date: daysFromNow(4, 9),
    endDate: daysFromNow(4, 13),
    expectedVolunteers: 60,
  },
  {
    title: 'Tree Plantation Drive',
    description:
      "Join us for a tree plantation drive in Mohammadpur and help build a greener and healthier city. Trees are not only the lungs of our planet, but also a source of clean air, shade and a better future for the next generation. Saplings, tools and gloves will be provided — just bring your enthusiasm.",
    eventType: 'Plantation',
    thumbnail: img('photo-1416879595882-3373a0480b5b'),
    location: 'Mohammadpur, Dhaka',
    date: daysFromNow(6, 8),
    endDate: daysFromNow(6, 12),
    expectedVolunteers: 80,
  },
  {
    title: 'Community Cleaning Camp',
    description:
      'A morning cleanup around Dhanmondi Lake: collecting litter, clearing walkways and raising awareness about keeping our shared spaces clean. Gloves, bags and refreshments are provided. Bring a reusable water bottle and wear comfortable shoes.',
    eventType: 'Cleanup',
    thumbnail: img('photo-1618477461853-cf6ed80faba5'),
    location: 'Dhanmondi, Dhaka',
    date: daysFromNow(9, 7, 30),
    endDate: daysFromNow(9, 11),
    expectedVolunteers: 50,
  },
  {
    title: 'Blood Donation Camp',
    description:
      'Donate blood and save lives at our Gulshan camp, run with trained medical staff. Donors must be 18 or older, weigh at least 50 kg, and feel healthy on the day. Volunteers are also needed for registration and donor care. Every bag of blood can help up to three patients.',
    eventType: 'Blood Donation',
    thumbnail: img('photo-1615461066841-6116e61058f4'),
    location: 'Gulshan, Dhaka',
    date: daysFromNow(12, 9),
    endDate: daysFromNow(12, 16),
    expectedVolunteers: 40,
  },
  {
    title: 'Food for Needy Families',
    description:
      'We will pack and distribute food parcels — rice, lentils, oil and vegetables — to families around New Market. Volunteers help with packing in the morning and distribution before noon. Come ready to lift, sort, smile and serve.',
    eventType: 'Food Distribution',
    thumbnail: img('photo-1593113646773-028c64a8f1b8'),
    location: 'New Market, Dhaka',
    date: daysFromNow(15, 10),
    endDate: daysFromNow(15, 14),
    expectedVolunteers: 70,
  },
  {
    title: 'Charity Event for Street Children',
    description:
      'A joyful day for street children in Uttara: games, art, storytelling, a shared lunch and gift bags with books and toys. Volunteers will run activity corners and spend time with the children. Small kindness, remembered for a long time.',
    eventType: 'Charity',
    thumbnail: img('photo-1488521787991-ed7bbaae773c'),
    location: 'Uttara, Dhaka',
    date: daysFromNow(18, 9),
    endDate: daysFromNow(18, 15),
    expectedVolunteers: 45,
  },
  {
    title: 'Blanket Distribution for the Needy',
    description:
      'As winter nights get colder, we will distribute blankets to people sleeping outdoors around Mohammadpur. Volunteers meet at the community centre for packing, then walk set routes in small teams. Warm clothes and a torch are recommended.',
    eventType: 'Donation',
    thumbnail: img('photo-1544027993-37dbfe43562a'),
    location: 'Mohammadpur, Dhaka',
    date: daysFromNow(21, 17),
    endDate: daysFromNow(21, 21),
    expectedVolunteers: 35,
  },
  {
    title: 'Free Learning Camp for Kids',
    description:
      'A weekend learning camp with reading, maths games and science fun for primary-school children in Mirpur. Teacher-volunteers and helpers are welcome; lesson plans and materials are prepared for you. Help a child fall in love with learning.',
    eventType: 'Others',
    thumbnail: img('photo-1503676260728-1c00da094a0b'),
    location: 'Mirpur 1, Dhaka',
    date: daysFromNow(25, 9),
    endDate: daysFromNow(25, 13),
    expectedVolunteers: 30,
  },
];

async function seed() {
  if (!process.env.MONGODB_URI) {
    console.error('Missing MONGODB_URI environment variable');
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');

  for (const event of seedEvents) {
    await Event.findOneAndUpdate(
      { title: event.title },
      { $set: { ...event, ...creator }, $setOnInsert: { attendees: [] } },
      { upsert: true, new: true }
    );
    console.log(`Seeded: ${event.title} (${event.date.toDateString()})`);
  }

  await mongoose.disconnect();
  console.log('Seeding complete.');
}

seed().catch(async (error) => {
  console.error('Seeding failed:', error);
  await mongoose.disconnect().catch(() => undefined);
  process.exit(1);
});
