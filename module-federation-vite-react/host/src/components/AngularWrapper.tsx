// AngularWrapper.tsx
import React, { useEffect, useRef } from 'react';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'angular-component': React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        [key: string]: any;
      };
    }
  }
}

const AngularWrapper: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadAngularComponent = async () => {
      try {
        // بارگذاری remote Angular
        // @ts-ignore
        await import('remoteAngular/remote-app');

        // اگر نیاز به initialization خاصی دارید اینجا اضافه کنید
      } catch (error) {
        console.error('Failed to load Angular component:', error);
      }
    };

    loadAngularComponent();
  }, []);

  return (
    <div ref={ref}>
      <angular-component></angular-component>
    </div>
  );
};

export default AngularWrapper;
