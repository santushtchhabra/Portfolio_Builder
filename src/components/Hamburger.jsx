function Hamburger({ isOpen, toggle }) {
  return (
    <button
      onClick={toggle}
      aria-label="Toggle menu"
      className="relative h-10 w-10 flex flex-col items-center justify-center gap-1.5 rounded-lg md:hidden focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-transform duration-300 hover:scale-110 active:scale-95"
    >
      <span
        className={`block h-0.5 w-6 bg-white rounded-full transition-all duration-300 ease-in-out ${isOpen ? "rotate-45 translate-y-2" : ""}`}
      />
      <span
        className={`block h-0.5 w-6 bg-white rounded-full transition-all duration-300 ease-in-out ${isOpen ? "opacity-0 scale-x-0" : "opacity-100"}`}
      />
      <span
        className={`block h-0.5 w-6 bg-white rounded-full transition-all duration-300 ease-in-out ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}
      />
    </button>
  );
}
export { Hamburger as default };
