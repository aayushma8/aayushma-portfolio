const People = () => {
  return (
    <section
      id="testimonials-section"
      className="common-padding relative mx-auto min-h-40 translate-y-0 overflow-y-clip py-0 will-change-transform"
    >
      <div className="border-flax-smoke-300 grid w-full grid-cols-12 border-b pb-[clamp(2.25rem,2.1786rem+0.3571vi,2.5rem)]">
        <h3 className="heading-1 max-sm:heading-2 text-flax-smoke-950 col-span-full leading-none font-bold uppercase will-change-auto">
          Learning <br />
          turned into doing /
        </h3>
        <div className="text-flax-smoke-800 col-span-full mt-[5%] flex justify-end gap-10 sm:gap-20 lg:col-span-10">
          <p className="heading-6 text-center text-nowrap uppercase">( Training )</p>
          <p className="heading-6 font-fancy w-full text-balance sm:max-w-[40ch]">
            Completed professional trainings and certifications in UI/UX, equipping me with
            practical skills to design and build modern digital experiences.
          </p>
          <a
            href="https://drive.google.com/file/d/1UGdiaOTfhnlbki-cfYDndHGU1lxmWkRC/view"
            target="_blank"
            rel="noreferrer"
            className="font-semibold underline hover:opacity-70 transition-all flex items-center gap-2"
          >
            View Certificates
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default People;
