const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white text-center py-6">
      <p className="text-sm opacity-80">
        © {new Date().getFullYear()} MiniTask App
      </p>
      <p className="text-xs opacity-50 mt-1">Built with React</p>
    </footer>
  );
};

export default Footer;
