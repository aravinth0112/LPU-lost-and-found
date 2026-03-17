const Footer = () => {
  return (
    <footer className="bg-surface py-12 mt-auto border-t border-border">
      <div className="container mx-auto px-4 text-center text-secondary">
        <p className="font-medium">&copy; {new Date().getFullYear()} LPU Lost & Found Hub. Crafted for the LPU Community.</p>
        <p className="text-sm mt-2 opacity-70 italic">Fast. Secure. Student-Centric.</p>
      </div>
    </footer>
  );
};

export default Footer;
