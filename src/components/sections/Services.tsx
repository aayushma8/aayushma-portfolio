import { animateSplitText } from '@/animations';
import { textSplitterIntoChar } from '@/functions';
import { useEffect, useMemo } from 'react';
import ServicesCard from '../ServicesCard';

const servicesCardProps = [
  {
    title: 'Frontend Development',
    body: 'I develop modern frontend applications using React and Tailwind, focusing on performance, scalability, and clean architecture. I ensure every interface is fast, responsive, and built for real-world users.',
    headings: ['React Applications', 'Responsive Interfaces', 'Scalable Code'],
    shape: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <path d="M100 0C103.395 53.7596 146.24 96.6052 200 100C146.24 103.395 103.395 146.24 100 200C96.6052 146.24 53.7596 103.395 0 100C53.7596 96.6052 96.6052 53.7596 100 0Z"/>
  </svg>`,
  },
  {
    title: 'UI/UX Design Process',
    body: 'I design user-centered experiences through structured UI/UX processes, from wireframing to final visuals. I focus on clarity, usability, and crafting interfaces that feel intuitive and visually refined.',
    headings: ['Wireframing', 'User Flows', 'Visual Design'],
    shape: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <path d="M127.14 200C99.9942 200 99.9943 167.423 72.8487 167.423C41.6048 167.423 0 158.386 0 127.133C0 99.9885 32.5678 99.9885 32.5678 72.8445C32.5678 41.6139 41.6048 0 72.8602 0C100.006 0 100.006 32.5774 127.151 32.5774C158.384 32.5774 200 41.6139 200 72.8675C200 100.012 167.421 100.012 167.421 127.156C167.409 158.444 158.384 200 127.14 200Z" />
  </svg>`,
  },
  {
    title: 'Mobile & Web Design',
    body: 'I create consistent and engaging designs for both mobile and web platforms. By balancing aesthetics with usability, I ensure seamless experiences across devices and screen sizes.',
    headings: ['Mobile Design', 'Web Interfaces', 'Design Systems'],
    shape: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <path d="M100 0L170.711 29.2893L200 100L170.711 170.711L100 200L29.2893 170.711L0 100L29.2893 29.2893L100 0Z" />
  </svg>`,
  },
];

const getStyle = (index: number) => {
  if (index === 0) return 'top-[calc(20vh_+_0em)] mb-[17.25em]';
  if (index === 1) return 'top-[calc(20vh_+_5.75em)] mb-[11.5em]';
  if (index === 2) return 'top-[calc(20vh_+_11.5em)] mb-[5.75em]';
  return '';
};

const Services = () => {
  const whatIDo = useMemo(() => textSplitterIntoChar('What I do /', true), []);

  useEffect(() => {
    animateSplitText('#what-i-do .letters', '#services-text', 0.7, 0.01, 0);
  }, []);

  return (
    <section id="services" className="padding-x mb-20">
      <div className="flex w-full flex-col">
        <h3
          id="what-i-do"
          dangerouslySetInnerHTML={{ __html: whatIDo }}
          className="heading-1 font-extrabold uppercase"
        ></h3>

        <div
          id="services-text"
          className="grid-gap text-flax-smoke-300 mt-[5%] grid grid-cols-12 justify-end opacity-0 lg:grid"
        >
          <p className="heading-6 text-flax-smoke-300/85 col-span-4 col-start-0 text-center text-nowrap md:col-start-4">
            ( SERVICES )
          </p>
          <p className="heading-4 font-fancy col-span-8 w-full text-balance sm:font-semibold md:col-span-5">
            Great experiences aren't by chance—they're designed. I craft thoughtful user journeys
            with intuitive wireframes, structure, and clean visuals.
          </p>
        </div>
      </div>

      <div className="relative mt-12 w-full lg:mt-[10%]">
        <div className="mt-12 flex flex-col justify-between gap-y-16">
          {servicesCardProps.map((card, index) => (
            <ServicesCard
              key={index}
              number={index + 1}
              title={card.title}
              body={card.body}
              headings={card.headings}
              shape={card.shape}
              className={`border-flax-smoke-500/50 sticky border-t bg-[#0B0B0A] ${getStyle(index)}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
