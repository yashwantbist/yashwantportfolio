export default function Contact() {
  return (
    <div className="contact">
      <div className="contact-app">
        <h1>Hi there!👋</h1>
      </div>

      <div className="social-links">
        <a
          href="https://github.com/YashwantBist"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="./Images/github.png"
            alt="Github"
            className="profile-pic"
          />
        </a>
        <a
          href="https://www.linkedin.com/in/yashwant-bist/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="./Images/linkedin.png"
            alt="Github"
            className="profile-pic"
          />
        </a>
      </div>
    </div>
  );
}
