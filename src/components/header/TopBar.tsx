export default function TopBar() {
  return (
    <div className="site-topbar">
      <div className="container">
        <div className="site-topbar-inner">
          <div className="site-topbar-contact">
            <a href="tel:+1234567890">
              <i className="fa-solid fa-phone" /> +1 (234) 567-890
            </a>
            <a href="mailto:info@1to1onlinetutor.com">
              <i className="fa-solid fa-envelope" />
              info@1to1onlinetutor.com
            </a>
          </div>
          <div className="site-topbar-message">Learn today. Grow tomorrow.</div>
        </div>
      </div>
    </div>
  );
}
