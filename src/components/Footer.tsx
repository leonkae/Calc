const Footer = () => {
  return (
    <footer className="border-t border-border/30 py-4 text-center text-xs text-muted-foreground">
      © {new Date().getFullYear()} SmartCalc — Built with precision
    </footer>
  );
};

export default Footer;
