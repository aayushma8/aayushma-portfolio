import { activateMagneto, resetMagneto } from '@/animations';
import { useEffect, useRef, type ReactNode } from 'react';

interface MagneticEffectProps {
  divId: string;
  textId: string;
  magnetoStrengthVal?: number;
  magnetoTextStrengthVal?: number;
  children: ReactNode;
}

const MagneticEffect = ({
  divId,
  textId,
  magnetoStrengthVal = 70,
  magnetoTextStrengthVal = 50,
  children,
}: MagneticEffectProps) => {
  const magnetoRef = useRef<HTMLElement | null>(null);
  const magnetoTextRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    magnetoRef.current = document.getElementById(divId);
    magnetoTextRef.current = document.getElementById(textId);

    if (window.innerWidth <= 700 || !magnetoRef.current) return;

    const handleMouseMove = (e: MouseEvent) => {
      activateMagneto(e, magnetoRef, magnetoTextRef, magnetoStrengthVal, magnetoTextStrengthVal);
    };

    const handleMouseLeave = () => {
      resetMagneto(magnetoRef, magnetoTextRef);
    };

    magnetoRef.current.addEventListener('mousemove', handleMouseMove);
    magnetoRef.current.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      magnetoRef.current?.removeEventListener('mousemove', handleMouseMove);
      magnetoRef.current?.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [divId, textId, magnetoStrengthVal, magnetoTextStrengthVal]);

  return <>{children}</>;
};

export default MagneticEffect;
