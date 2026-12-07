import { Link } from "react-router-dom";
import {
  ArrowRight,
  GraduationCap,
  Briefcase,
  Plane,
  FileCheck,
  Search,
  CalendarCheck,
  ShieldCheck,
  Clock3,
  Globe2,
  Headphones,
  Star,
  Quote,
  CheckCircle2
} from "lucide-react";

import countries from "../data/countries";
import CountryCard from "../components/CountryCard";

function Home() {
  const services = [
    {
      title: "Discover & Dream",
      description: "Shortlists that turn your travel ideas into clear destination choices.",
      icon: Plane
    },
    {
      title: "Study Abroad",
      description: "Map admissions, courses and visa requirements for global campuses.",
      icon: GraduationCap
    },
    {
      title: "Move for Work",
      description: "Plan a confident career move with organized work visa guidance.",
      icon: Briefcase
    },
    {
      title: "Global Business",
      description: "Prepare for meetings, exhibitions and international partnerships.",
      icon: FileCheck
    }
  ];

  const benefits = [
    {
      title: "One Calm Workspace",
      description:
        "Build every application through clear sections instead of scattered paperwork.",
      icon: FileCheck
    },
    {
      title: "Milestone Visibility",
      description:
        "Know exactly what stage your journey has reached with a simple progress trail.",
      icon: Clock3
    },
    {
      title: "Borderless Discovery",
      description:
        "Compare destinations side by side and find the route that fits your plans.",
      icon: Globe2
    },
    {
      title: "Human Guidance",
      description:
        "Reserve a private planning session and prepare the right questions in advance.",
      icon: Headphones
    }
  ];

  const testimonials = [
    {
      name: "Aarav Sharma",
      role: "Graduate Applicant",
      country: "Canada",
      message:
        "The checklist gave me a clear plan, from my first document search to the final review."
    },
    {
      name: "Priya Mehta",
      role: "Independent Traveler",
      country: "United Kingdom",
      message:
        "I could compare destinations without feeling overwhelmed and reserve guidance in minutes."
    },
    {
      name: "Rohan Kapoor",
      role: "International Professional",
      country: "Germany",
      message:
        "Seeing each milestone on one screen made a complicated move feel genuinely manageable."
    }
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container hero-content">
          <div>
            <span className="hero-tag">
              Plan beyond borders
            </span>

            <h1>
              From Ambition to
              <span> Arrival</span>
            </h1>

            <p>
              Shape your global journey with destination insights,
              guided applications, expert sessions and real-time progress.
            </p>

            <div className="hero-buttons">
              <Link to="/apply" className="primary-btn">
                Start Your Journey <ArrowRight size={18} />
              </Link>

              <Link to="/countries" className="outline-btn">
                Browse Destinations
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-visual-orbit" />
            <Plane size={82} strokeWidth={1.35} />
            <h2>The next chapter is global</h2>
            <p>Clarity for every mile ahead.</p>
            <div className="hero-visual-tags">
              <span>Curated destinations</span>
              <span>Digital planning</span>
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section className="section container">
        <div className="section-heading">
          <span>POPULAR DESTINATIONS</span>
          <h2>Find Your Next Horizon</h2>
          <p>
            Explore practical profiles for leading study, work and travel destinations.
          </p>
        </div>

        <div className="country-grid">
          {countries.slice(0, 6).map((country) => (
            <CountryCard
              key={country.id}
              country={country}
            />
          ))}
        </div>

        <div className="center">
          <Link to="/countries" className="outline-btn">
            View All Countries <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* VISA SERVICES */}
      <section className="services-section">
        <div className="container section">
          <div className="section-heading">
            <span>OUR SERVICES</span>
            <h2>Visa Services for Every Journey</h2>
            <p>
              Choose the visa service that suits your needs.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  className="service-card"
                  key={service.title}
                >
                  <div className="service-icon">
                    <Icon size={27} />
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <Link to="/countries">
                    Explore Service
                    <ArrowRight size={16} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section container">
        <div className="section-heading">
          <span>TRAVEL PATHWAYS</span>
          <h2>Every Journey Needs a Route</h2>
          <p>
            Pick a pathway and keep the application process focused.
          </p>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <Search size={34} />
            <h3>1. Explore</h3>
            <p>
              Choose your destination and visa category.
            </p>
            <h3>1. Map Your Route</h3>
            <p>Compare a destination with your purpose and priorities.</p>
          </div>

          <div className="step-card">
            <FileCheck size={34} />
            <h3>2. Apply</h3>
            <p>
              Complete the visa application form.
            </p>
          </div>

          <div className="step-card">
            <CalendarCheck size={34} />
            <h3>3. Consult</h3>
            <p>
              Schedule a consultation with our team.
            </p>
          </div>

          <div className="step-card">
            <ShieldCheck size={34} />
            <h3>4. Track</h3>
            <p>
              Monitor your application progress online.
            </p>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-choose-section">
        <div className="container section">
          <div className="section-heading">
            <span>THE VISAORBIT DIFFERENCE</span>
            <h2>Less Guesswork. More Direction.</h2>
            <p>
              One thoughtfully designed workspace keeps your destination, documents,
              conversations and progress in perfect view.
            </p>
          </div>

          <div className="benefits-grid">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div
                  className="benefit-card"
                  key={benefit.title}
                >
                  <div className="benefit-icon">
                    <Icon size={28} />
                  </div>

                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>

                  <div className="benefit-check">
                    <CheckCircle2 size={17} />
                    <span>Visa planning tools</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Map the World Ahead?</h2>

          <p>
            Choose a destination and build a stronger first step today.
          </p>

          <Link to="/apply" className="cta-btn">
            Create an Application <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;
