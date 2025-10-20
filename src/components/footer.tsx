// app/components/Footer.tsx

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-gray-800 py-4">
      <div className="container mx-auto px-6 text-center text-gray-400 text-sm">
        <p>&copy; {currentYear} Harsh Sawaji. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
