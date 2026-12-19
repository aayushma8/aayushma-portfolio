import {
  animateSplitText,
  xToZero,
  animateAboutMeSectionLeave,
} from '@/animations';
import { profile2 } from '@/assets/images';
import { textSplitterIntoChar } from '@/functions';
import { useEffect, useMemo } from 'react';

const AboutMe = () => {
  const aboutMe = useMemo(
    () => textSplitterIntoChar('UI/UX Designer, Developer/...', true, true),
    [],
  );

  useEffect(() => {
    animateSplitText(
      '#little-bit-about-me .letters',
      '#little-bit-about-me',
      1,
      0.01,
      0,
      () => {
        xToZero('#down-arrow-2');
      },
    );

    animateAboutMeSectionLeave('#about-me-section');
  }, []);

  return (
    <section
      id="about-me-section"
      className="common-padding text-flax-smoke-200 relative z-10 overflow-y-clip rounded-b-3xl bg-[#0B0B0A] shadow-2xl will-change-auto sm:mt-0"
    >
      <div className="md:column-gap grid grid-cols-12">
        <div className="hide-on-mobile overflow-hidden md:col-span-4">
          <svg
            id="down-arrow-2"
            stroke="currentColor"
            fill="none"
            strokeWidth="1.25"
            viewBox="6 6 12 12"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="hide-on-mobile m-0 size-20 -translate-x-full p-0"
            height="1em"
            width="1em"
            xmlns="http://www.w3.org/2000/svg"
          >
            <line x1="7" y1="7" x2="17" y2="17"></line>
            <polyline points="17 7 17 17 7 17"></polyline>
          </svg>
        </div>

        <h3
          id="little-bit-about-me"
          dangerouslySetInnerHTML={{ __html: aboutMe }}
          className="heading-1-alt lg:heading-1 section-heading col-span-full leading-none font-extrabold uppercase md:col-span-8 md:col-start-6"
        ></h3>
      </div>

      <div className="padding-y md:column-gap mt-6 grid grid-cols-12">
        <div className="pointer-events-none col-span-full content-end rounded-lg select-none md:col-span-4">
          <img
            src={profile2}
            className="aspect-[1.5/2] rounded-lg object-cover object-top mix-blend-screen brightness-90 grayscale"
            alt="My Picture"
          />
        </div>
        <div className="col-span-11 mt-10 md:col-span-8 md:col-start-6">
          <p className="heading-4 relative w-full max-w-[40ch] leading-snug font-medium text-balance">
            With a strong foundation in UI/UX design and frontend-development, I turn ideas into
            meaningful digital experiences — from concept to launch — crafting interfaces that are
            intuitive, impactful, and built to last.
          </p>

          <div className="text-flax-smoke-300 mt-[5%] flex justify-start gap-10 sm:gap-20">
            <p className="heading-6 text-flax-smoke-300/85 text-center text-nowrap">( ABOUT ME )</p>
            <p className="heading-6 font-fancy w-full text-balance sm:max-w-[40ch]">
              I'm a BSc. CSIT graduate with hands-on experience in UI/UX design and frontend
              development, passionate about building functional, user-friendly, and visually clear
              digital products. I enjoy turning complex ideas into simple, usable interfaces through
              thoughtful design and clean implementation. <br />
              <br />
              When I'm not designing or coding, I enjoy watching movies, reading books, vibing to
              music, and getting lost in good stories.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
