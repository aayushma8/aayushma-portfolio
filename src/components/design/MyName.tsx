const MyName = () => {
  return (
    <>
      <h1 className="sr-only">Aayushma Bhusal - UI/UX Designer</h1>
      <h2 className="sr-only">UI/UX Designer & Frontend Developer</h2>

      {/* Big visible title */}
      <div className="overflow-hidden">
        <h1
          className="font-fancy text-[clamp(2.8rem,9vw,6.5rem)] leading-[0.85] font-black -tracking-tight lg:text-[clamp(4.2rem,10vw,9rem)]"
          style={{ lineHeight: '0.82', wordBreak: 'break-all', hyphens: 'auto' }}
        >
          UI/UX DESIGNER
        </h1>
      </div>
    </>
  );
};

export default MyName;
