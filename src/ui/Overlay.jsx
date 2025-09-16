import { useEffect, useState } from "react";

function Overlay({ children }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setVisible(true), 10);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-50 flex min-h-dvh items-center justify-center bg-[var(--dark)] transition-opacity duration-500 ${
        visible ? "opacity-75" : "opacity-0"
      }`}
    >
      {children}
    </div>
  );
}

export default Overlay;
