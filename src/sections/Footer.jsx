import { MdEmail } from 'react-icons/md';
import { FaLinkedin, FaTwitter, FaInstagram, FaGithub } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="social-links">
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=komalzahid.dev@gmail.com" target="_blank" rel="noopener noreferrer">
            <MdEmail />
          </a>
          <a href="https://linkedin.com/in/komal-zahid-5992572a4" target="_blank" rel="noopener noreferrer">
            <FaLinkedin />
          </a>
          <a href="https://github.com/Komal-commits-ai" target="_blank" rel="noopener noreferrer">
            <FaGithub />
          </a>
        </div>
        <p>© 2024 Komal Zahid. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;