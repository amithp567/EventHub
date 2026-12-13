import { Link } from "react-router-dom";
import {Mail, ArrowUp } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          <div className="space-y-4">
            <Link to="/" className="text-2xl font-bold tracking-tight text-navy">
              EventHub<span className="text-primary">.</span>
            </Link>

            <p className="max-w-xs text-sm leading-6 text-muted">
              Discover amazing events, book your seats, and create
              unforgettable experiences with EventHub.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-navy">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm text-muted">
              <li>
                <Link to="/" className="transition-colors hover:text-primary">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/book/me" className="transition-colors hover:text-primary">
                  My Bookings
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-primary">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-navy">
              Explore
            </h3>

            <ul className="space-y-3 text-sm text-muted">
              <li>Concerts</li>
              <li>Workshops</li>
              <li>Conferences</li>
              <li>Sports Events</li>
            </ul>
          </div>

            <div>
            <h3 className="mb-4 font-semibold text-navy">
                Get in Touch
            </h3>

            <div className="flex items-center gap-2 text-sm text-muted">
                <Mail size={17} />
                <a
                href="mailto:support@eventhub.com"
                className="transition-colors hover:text-primary"
                >
                support@eventhub.com
                </a>
            </div>
            </div>

        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-center sm:flex-row sm:text-left">

          <p className="text-sm text-muted">
            © {new Date().getFullYear()} EventHub. All rights reserved.
          </p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 text-sm font-medium text-text transition-colors hover:text-primary"
          >
            Back to top
            <ArrowUp size={16} />
          </button>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
