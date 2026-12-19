import MagneticEffect from './MagneticEffect';

interface BurgerMenuBtnProps {
  id?: string;
  className?: string;
  onClick?: () => void;
}

const BurgerMenuBtn = ({ id, className, onClick }: BurgerMenuBtnProps) => {
  return (
    <MagneticEffect divId="magneto" textId="magnetoText">
      <div id={id} className={`fixed right-7 top-7 z-20${className ? ' ' + className : ''}`} onClick={onClick}>
        <div
          id="magneto"
          className="flex-center size-14 cursor-pointer rounded-full bg-flax-smoke-300 brightness-90 ease-in-out lg:size-[4.5rem]"
        >
          <span
            className="w-[100%] text-center before:bg-flax-smoke-700 after:bg-flax-smoke-700"
            id="magnetoText"
          ></span>
        </div>
      </div>
    </MagneticEffect>
  );
};

export default BurgerMenuBtn;
