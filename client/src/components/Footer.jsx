const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#3b82f6]/70 bg-[#0a0a0c] py-6 text-white relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        <span className="font-['Fira_Code'] text-xs sm:text-sm text-gray-300">© {year} Nilesh Verma. All rights reserved.</span>
        <span className="font-['Fira_Code'] text-xs sm:text-sm text-gray-400">Designed &amp; Developed by Nilesh Verma.</span>
      </div>
    </footer>
  );
};

export default Footer;
