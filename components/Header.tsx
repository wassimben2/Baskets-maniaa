import NavItems from './NavItems';

const Header = () => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6">
        <h1 className="text-xl font-bold text-stone-900 sm:text-2xl">Baskets Mania</h1>
        <NavItems />
      </div>
    </header>
  );
};

export default Header;
