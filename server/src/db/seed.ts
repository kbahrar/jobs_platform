import * as dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load .env from server directory BEFORE importing db
dotenv.config({ path: join(__dirname, '../../.env') });

// Now import after env is loaded
const { db } = await import('./index.js');
import { departments, positions } from './schema.js';

async function seed() {
  try {
    // Insert departments
    const engineeringDept = await db
      .insert(departments)
      .values({ name: 'Engineering' })
      .onConflictDoNothing()
      .returning();

    const designDept = await db
      .insert(departments)
      .values({ name: 'Design' })
      .onConflictDoNothing()
      .returning();

    const productDept = await db
      .insert(departments)
      .values({ name: 'Product' })
      .onConflictDoNothing()
      .returning();

    const marketingDept = await db
      .insert(departments)
      .values({ name: 'Marketing' })
      .onConflictDoNothing()
      .returning();

    const customerSuccessDept = await db
      .insert(departments)
      .values({ name: 'Customer Success' })
      .onConflictDoNothing()
      .returning();

    // Insert sample positions
    await db.insert(positions).values([
      {
        title: 'Software engineer',
        departmentId: engineeringDept[0]?.id || 1,
        workType: 'Hybrid',
        location: 'Rabat, Morocco',
        description: 'Full Stack Developer position',
        whatWeDo: 'MarKoub.ma is a pioneering intercity bus ticketing platform in Morocco, committed to making travel easy, affordable, and convenient for everyone. We provide a seamless online experience for booking bus tickets, connecting users with a wide network of bus operators across the country. We are looking for a dynamic and experienced Full Stack Developer to join our team.',
        yourMission: `• Developing application components using React, Next.js, and React Native (with Expo).
• Adhering to and enforcing practices, procedures, and use of tool sets described in the team's working agreement.
• Building, improving, and maintaining our code base and projects, ensuring they are easy to use, properly tested, simple to extend, and ultimately driving value for our users.
• Working as a generalist across back-end, front-end, and mobile development priorities, building integrations and other features for the product.
• Supporting the test-driven development of the software stack (e.g., code reviews, unit tests, CI) and documentation.
• Implementing integrations with internal and external systems.
• Writing clean, efficient, and well-documented code.`,
        yourProfile: `• Experience in building frontend architecture and design systems.
• Practical experience in e2e and unit testing.
• Working understanding of mono repos and micro-frontends.
• Proficient with TypeScript (both frontend and backend).
• Great understanding of CI/CD, GitHub Actions, and Vite.
• Experience in mobile development using React Native and Expo.
• Able to learn new systems and languages with a short ramp-up period.
• Experienced in architecting and implementing robust, scalable solutions that tackle real user needs.
• Curious, positive, and a doer mentality.
• 3+ years of professional experience with React, Next.js, React Native, and TypeScript.`,
        techStack: `• Frontend: React, Next.js, JavaScript, TypeScript, Vite
• Mobile: React Native, Expo
• Libraries: TRPC, Shadcn UI, Drizzle ORM, Node SDKs for various tools
• FullStack: Next.js
• Backend: Node.js, Nitro
• DB: MySQL, Planetscale, Postgres, Clickhouse
• Cloud: VPS, Docker, Cloudflare, R2, Cloudflare Workers`,
        whatWeOffer: `• Opportunity to be part of a passionate, dynamic and motivated team.
• An entrepreneurial journey in a fast growing pioneering scale-up.
• Flexibility and a hybrid work environment.`,
      },
      {
        title: 'UX Designer',
        departmentId: designDept[0]?.id || 2,
        workType: 'Hybrid',
        location: 'Rabat, Morocco',
        description: 'UX Designer position',
        whatWeDo: 'Join our design team to create amazing user experiences.',
        yourMission: 'Design intuitive and user-friendly interfaces.',
        yourProfile: 'Experience in UX design and user research.',
        whatWeOffer: 'Creative work environment and growth opportunities.',
      },
      {
        title: 'Product Manager',
        departmentId: productDept[0]?.id || 3,
        workType: 'Hybrid',
        location: 'Rabat, Morocco',
        description: 'Product Manager position',
        whatWeDo: 'Lead product development and strategy.',
        yourMission: 'Define product roadmap and work with cross-functional teams.',
        yourProfile: 'Experience in product management and agile methodologies.',
        whatWeOffer: 'Leadership opportunities and competitive salary.',
      },
      {
        title: 'Graphic Designer',
        departmentId: designDept[0]?.id || 2,
        workType: 'Hybrid',
        location: 'Rabat, Morocco',
        description: 'Graphic Designer position',
        whatWeDo: 'Create visual designs for marketing and product.',
        yourMission: 'Design marketing materials and brand assets.',
        yourProfile: 'Proficiency in Adobe Creative Suite.',
        whatWeOffer: 'Creative freedom and portfolio building opportunities.',
      },
      {
        title: 'Marketing Manager',
        departmentId: marketingDept[0]?.id || 4,
        workType: 'Hybrid',
        location: 'Rabat, Morocco',
        description: 'Marketing Manager position',
        whatWeDo: 'Drive marketing strategy and campaigns.',
        yourMission: 'Develop and execute marketing plans.',
        yourProfile: 'Experience in digital marketing and analytics.',
        whatWeOffer: 'Marketing budget and team leadership.',
      },
      {
        title: 'Account Manager',
        departmentId: customerSuccessDept[0]?.id || 5,
        workType: 'Hybrid',
        location: 'Rabat, Morocco',
        description: 'Account Manager position',
        whatWeDo: 'Manage client relationships and ensure satisfaction.',
        yourMission: 'Build strong relationships with clients.',
        yourProfile: 'Excellent communication and relationship-building skills.',
        whatWeOffer: 'Client-facing role with growth potential.',
      },
    ]);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
}

seed();

