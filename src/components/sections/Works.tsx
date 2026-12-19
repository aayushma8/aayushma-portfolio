import { animateSplitText } from '@/animations';
import { work1, work2, work3, work4, work5, work6, work7 } from '@/assets/videos';
import { textSplitterIntoChar } from '@/functions';
import gsap from 'gsap';
import { useEffect, useMemo, useRef, useState } from 'react';

const selectedWorksProps = [
  {
    name: 'Hajir',
    category: 'Product Design',
    tags: ['UI/UX', 'Product Design', 'Prototyping', 'HRMS'],
    videoSrc: work6,
    url: 'https://aayushma8.notion.site/Hajir-HRM-370ef8dac68f83938fd3811afd157335',
    year: '2026',
  },
  {
    name: 'Dialinger',
    category: 'Product Design',
    tags: ['UI/UX', 'Product Design', 'Prototyping', 'CRM'],
    videoSrc: work7,
    url: 'https://aayushma8.notion.site/Dialinger-3b4ef8dac68f8088b8d3e67d646b4bfa',
    year: '2026',
  },
  {
    name: 'route 360',
    category: 'Frontend & Design',
    tags: ['React', 'Tailwind', 'Gsap'],
    videoSrc: work1,
    url: 'https://aayushma8.notion.site/Route360-aaaef8dac68f839f96610108a2967ffc',
    year: '2026',
  },
  {
    name: 'Baato Maps',
    category: 'UI/UX & Material Design',
    tags: ['Material Design', 'Prototype', 'Wireframe'],
    videoSrc: work2,
    url: 'https://aayushma8.notion.site/Baato-Maps-6a4ef8dac68f83c9a79c012146538d40',
    year: '2026',
  },
  {
    name: 'Agri Baato',
    category: 'User Interface & Revamped App Design',
    tags: ['UI', 'UX', 'Prototyping'],
    videoSrc: work3,
    url: 'https://aayushma8.notion.site/AgriBaato-a07ef8dac68f8286b24e01fcd9bb4128',
    year: '2025',
  },
  {
    name: 'Construction Site',
    category: 'Frontend & UI/UX Design',
    tags: ['Tailwind', 'NextJS'],
    videoSrc: work4,
    url: 'https://aayushma8.notion.site/Construction-Site-c7bef8dac68f8243beb88140361cdd0d',
    year: '2025',
  },
  {
    name: 'Entrace Park',
    category: 'UI/UX Design & Logo Design',
    tags: ['Freelance', 'UI/UX Design'],
    videoSrc: work5,
    url: 'https://aayushma8.notion.site/Entrance-Park-980ef8dac68f82408880816b0591e5b9',
    year: '2025',
  },
];

const Works = () => {
  const [index, setIndex] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const selectedWorks = useMemo(() => textSplitterIntoChar('Selected Works / ', true), []);

  const isSmallScreen = window.innerWidth < 768;

  const tl = useMemo(
    () =>
      gsap
        .timeline({ defaults: { duration: 0.25 } })
        .to(['#cursor', '#inner'], { scale: 1, opacity: 1 })
        .paused(true),
    [],
  );

  const showCursor = () => tl.play();
  const hideCursor = () => tl.reverse();

  const createForwardTimeline = (i: number) => {
    const ftl = gsap.timeline({ defaults: { duration: 0.3 } });
    ftl
      .set('#index', {
        yPercent: 100,
        onComplete: () => {
          setIndex(Math.min(i, selectedWorksProps.length - 1));
        },
      })
      .to('#index', { yPercent: 0, ease: 'power1.inOut' });
    return ftl;
  };

  const createBackwardTimeline = (i: number) => {
    const btl = gsap.timeline({ defaults: { duration: 0.3 } });
    btl
      .set('#index', {
        yPercent: -100,
        onComplete: () => {
          setIndex(Math.max(i, 0));
        },
      })
      .to('#index', { yPercent: 0, duration: 0.3, ease: 'power1.inOut' });
    return btl;
  };

  useEffect(() => {
    // stop all videos initially
    videoRefs.current.forEach((video) => {
      if (video && !video.paused) {
        video.pause();
        video.currentTime = 0;
      }
    });

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) {
          video.play();
          video.classList.remove('blur');
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, {
      threshold: 0.75,
    });

    videoRefs.current.forEach((video) => {
      if (video) observer.observe(video);
    });

    animateSplitText('#selectedWorks .letters', '#selected-works-text', 0.7, 0.01, 0);

    if (!isSmallScreen) {
      gsap.utils.toArray('.work-card').forEach((div: unknown, i: number) => {
        gsap.timeline({ defaults: { duration: 0.7 } }).to(div as Element, {
          scrollTrigger: {
            trigger: div as Element,
            start: 'top 25%',
            end: 'bottom 25%',
            scrub: 0.01,
            onLeaveBack: () => {
              if (index !== 0) {
                gsap.to('#index', {
                  yPercent: 100,
                  duration: 0.3,
                  ease: 'power4.inOut',
                  onComplete: () => {
                    createBackwardTimeline(i - 1);
                  },
                });
              }
            },
          },
          ease: 'power1.inOut',
          onComplete: () => {
            if (index !== selectedWorksProps.length - 1) {
              gsap.to('#index', {
                yPercent: -100,
                duration: 0.3,
                ease: 'power4.inOut',
                onComplete: () => {
                  createForwardTimeline(i + 1);
                },
              });
            }
          },
        });
      });
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="works" className="common-padding mb-20">
      <div className="flex flex-col">
        <h3
          id="selectedWorks"
          dangerouslySetInnerHTML={{ __html: selectedWorks }}
          className="heading-1 text-start leading-none font-bold uppercase"
        ></h3>
        <p className="heading-1 text-flax-smoke-400 text-opacity-50 hidden w-4/5 text-end font-extrabold sm:block">
          ( {selectedWorksProps.length} )
        </p>

        <div
          id="selected-works-text"
          className="md:column-gap text-flax-smoke-300 mt-[5%] grid grid-cols-12 justify-end opacity-0 lg:grid"
        >
          <p className="heading-6 text-flax-smoke-300/85 col-span-4 text-center text-nowrap lg:col-start-2">
            (
            <span className="inline sm:hidden"> {selectedWorksProps.length} </span>
            PROJECTS )
          </p>
          <p className="heading-4 font-fancy col-span-8 w-full text-balance sm:font-semibold lg:col-span-7">
            A curated selection of office projects and freelance work, designed and developed with
            precision.
          </p>
        </div>
      </div>

      <div className="sm:column-gap relative mt-12 grid size-full grid-cols-12 lg:mt-[10%]">
        <div className="text-flax-smoke-100 sticky top-12 col-span-5 hidden h-fit w-full overflow-hidden text-[22vw] leading-[0.8] font-semibold md:flex">
          <span className="font-title! relative -tracking-wider">0</span>
          <span id="index" className="font-title! relative -tracking-wider will-change-transform">
            {index + 1}.
          </span>
        </div>
        <aside
          onMouseEnter={showCursor}
          onMouseLeave={hideCursor}
          className="relative col-span-full flex flex-col space-y-10 md:col-span-7"
        >
          {selectedWorksProps.map((work, i) => (
            <div key={i} className="work-card @container">
              <a className="group" target="_blank" rel="noreferrer" href={work.url}>
                <div className="flex-center relative aspect-5/2 overflow-hidden rounded-lg p-4">
                  <div className="flex-center z-10 h-full w-full overflow-hidden rounded-lg">
                    <video
                      ref={(el) => {
                        videoRefs.current[i] = el;
                      }}
                      src={work.videoSrc}
                      muted
                      autoPlay={false}
                      className="h-full w-full rounded-md object-contain transition-all duration-500 ease-in-out"
                    ></video>
                  </div>
                </div>

                <div>
                  <p className="heading-6 font-title! mt-[2%] mb-[1%] leading-none">
                    {work.category}
                  </p>
                  <div className="items-center justify-between sm:flex">
                    <h3 className="heading-3 font-title! font-bold uppercase">{work.name}</h3>
                    <div className="flex gap-1.5 select-none">
                      {work.tags.map((tag) => (
                        <p
                          key={tag}
                          className="border-flax-smoke-300 hover:bg-flax-smoke-300 hover:text-flax-smoke-900 rounded-full border px-4 py-2 transition-[background-color,color] duration-500 ease-in-out"
                        >
                          <span>{tag}</span>
                        </p>
                      ))}
                      <p className="border-flax-smoke-300 bg-flax-smoke-300 text-flax-smoke-900 hover:text-flax-smoke-300 rounded-full border px-4 py-2 transition-[background-color,color] duration-500 ease-in-out hover:bg-transparent">
                        <span>{work.year}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
};

export default Works;
