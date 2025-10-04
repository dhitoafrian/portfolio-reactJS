function Footer() {
  return (
    <div className="footer mt-32 mb-2">
      <div className="flex justify-between items-center md:flex-row  flex-col gap-4 md:gap-0">
        <h2 className="text-2xl font-bold text-blue-500">ReactJS</h2>
        <div className="md:flex gap-7 hidden">
          <a
            href="#Home"
            className="font-semibold hover:text-blue-400 transition-all"
          >
            <i className="ri-home-4-line mr-2"></i>Home
          </a>
          <a
            href="#About"
            className="font-semibold hover:text-blue-400 transition-all"
          >
            <i className="ri-user-line mr-2"></i>About
          </a>
          <a
            href="#Project"
            className="font-semibold hover:text-blue-400 transition-all"
          >
            <i className="ri-projector-line mr-2"></i>Project
          </a>
          <a
            href="#Contact"
            className="font-semibold hover:text-blue-400 transition-all"
          >
            <i className="ri-mail-line mr-2"></i>Contact
          </a>
        </div>
        <div className="flex gap-4">
          <a href="https://github.com/dhitoafrian" target="_blank">
            <i className="ri-github-fill ri-2x"></i>
          </a>
          <a href="https://www.linkedin.com/in/dhito-afrian-411041378/" target="_blank">
            <i className="ri-linkedin-fill ri-2x"></i>
          </a>
          <a href="https://www.youtube.com/@dhitoafrian8346" target="_blank">
            <i className="ri-youtube-fill ri-2x"></i>
          </a>
          <a href="https://www.instagram.com/e.eofu/" target="_blank">
            <i className="ri-instagram-fill ri-2x"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Footer;
