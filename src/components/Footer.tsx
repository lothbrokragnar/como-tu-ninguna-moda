const Footer = () => {
  return (
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="font-serif text-lg font-semibold tracking-tight text-foreground">
            Como Tú <span className="italic font-normal text-accent">Ninguna</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#servicios" className="hover:text-foreground transition-colors">Servicios</a>
            <a href="#nosotros" className="hover:text-foreground transition-colors">Nosotros</a>
            <a href="#contacto" className="hover:text-foreground transition-colors">Contacto</a>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 Como Tú Ninguna
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
