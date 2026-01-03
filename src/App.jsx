import { useState } from "react";
import "./App.css";

const TABS = [
  { id: "home", label: "Home" },
  { id: "features", label: "Features" },
  { id: "gallery", label: "Gallery" },
  { id: "booking", label: "Booking" },
  { id: "events", label: "Events" },
  { id: "donate", label: "Donate" },
  { id: "contact", label: "Contact" },
];

function Navbar({ activeTab, setActiveTab }) {
  const [navOpen, setNavOpen] = useState(false);

  const handleClick = (e, tabId) => {
    e.preventDefault();
    setActiveTab(tabId);
    setNavOpen(false);
    // update URL hash so your links like http://localhost:5173/#home still work
    window.location.hash = tabId;
  };

  return (
    <header className={`navbar ${navOpen ? "nav-open" : ""}`} id="siteHeader">
      <div className="nav-inner">
        <div className="brand">
          <div className="logo">Om</div>
          <div>
            <h1>Temple Visit</h1>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>
              Reserve your slot • Donate • Events
            </div>
          </div>
        </div>

        <nav aria-label="primary navigation">
          <button
            className="menu-toggle"
            aria-label="menu"
            onClick={() => setNavOpen((v) => !v)}
          >
            ☰
          </button>
          <ul id="navList">
            {TABS.map((tab) => (
              <li key={tab.id}>
                <a
                  href={`#${tab.id}`}
                  className={activeTab === tab.id ? "active" : ""}
                  onClick={(e) => handleClick(e, tab.id)}
                >
                  {tab.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-card">
        <h2>Welcome to the Temple Visit Portal</h2>
        <p className="lead">
          Plan your visit easily — pick a slot, choose darshan type, and donate
          securely. Browse gallery, join events, or take a virtual tour.
        </p>

        <div className="features" id="features">
          <h3>Key Features</h3>
          <ul>
            <li>Temple information pages</li>
            <li>Visit booking system — interactive</li>
            <li>Gallery &amp; virtual tour</li>
            <li>Donation portal</li>
            <li>Event calendar</li>
          </ul>
        </div>

        <div style={{ marginTop: 12 }}>
          <h4 style={{ marginBottom: 6 }}>Virtual tour</h4>
          <div
            style={{
              borderRadius: 8,
              overflow: "hidden",
              border: "1px solid #e6e9f5",
            }}
          >
            <iframe
              width="100%"
              height="200"
              src="https://www.youtube.com/embed/rT4eO7wXtqs?si=EYtAUDOg5IiPRYwj"
              title="Virtual tour sample"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>

      <BookingForm />
    </section>
  );
}

function BookingForm() {
  const [selectedDarshan, setSelectedDarshan] = useState("General");

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const date = form.date.value;
    const count = Number(form.count.value);

    if (!name || !phone || !date || !count) {
      alert("Please fill required fields.");
      return;
    }

    alert(
      `Thanks ${name}! Your slot on ${date} for ${count} visitor(s) (${selectedDarshan}) is noted.\n\nThis is a demo: integrate with backend to store reservations.`
    );

    form.reset();
    setSelectedDarshan("General");
  };

  const handlePhoneInput = (e) => {
    e.target.value = e.target.value.replace(/[^\d]/g, "").slice(0, 10);
  };

  return (
    <aside className="hero-card" id="booking">
      <h3 style={{ marginTop: 0 }}>Temple Visit Registration</h3>
      <p className="small-note">
        Fill this form to reserve your visit slot. All fields marked * are
        mandatory.
      </p>

      <form id="bookingForm" onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label htmlFor="name">Full Name *</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="e.g. Ramesh Kumar"
            required
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label htmlFor="phone">Phone Number *</label>
          <input
            id="phone"
            name="phone"
            type="text"
            placeholder="10-digit mobile"
            pattern="[0-9]{10}"
            required
            onInput={handlePhoneInput}
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="optional@example.com"
          />
        </div>

        <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
          <div style={{ flex: 1 }}>
            <label htmlFor="date">Date of Visit *</label>
            <input id="date" name="date" type="date" required />
          </div>
          <div style={{ width: 140 }}>
            <label htmlFor="count">Head Count *</label>
            <input
              id="count"
              name="count"
              type="number"
              min="1"
              defaultValue="1"
              required
            />
          </div>
        </div>

        <div style={{ marginBottom: 12 }}>
          <label htmlFor="slot">Preferred Time Slot *</label>
          <select id="slot" name="slot" required>
            <option value="">Select a time slot</option>
            <option>6:00 AM – 7:00 AM</option>
            <option>7:00 AM – 8:00 AM</option>
            <option>8:00 AM – 9:00 AM</option>
            <option>5:00 PM – 6:00 PM</option>
            <option>6:00 PM – 7:00 PM</option>
          </select>
        </div>

        <div>
          <label>Choose Darshan Type *</label>
          <div className="darshan-type" id="darshanBtns">
            {["General", "Special Pooja", "Seva", "VIP"].map((type) => (
              <button
                key={type}
                type="button"
                data-val={type}
                className={selectedDarshan === type ? "active" : ""}
                onClick={() => setSelectedDarshan(type)}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 12 }}>
          <label htmlFor="purpose">Purpose / Notes</label>
          <textarea
            id="purpose"
            name="purpose"
            placeholder="e.g. special pooja, anniversary, family visit"
          ></textarea>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 12,
          }}
        >
          <input id="confirm" name="confirm" type="checkbox" required />
          <label htmlFor="confirm" style={{ margin: 0 }}>
            I confirm that the details provided are correct and I will follow
            temple guidelines.
          </label>
        </div>

        <div className="btn-row">
          <button className="btn primary" type="submit">
            Reserve Slot
          </button>
          <button className="btn ghost" type="reset">
            Reset
          </button>
        </div>

        <div className="muted-center">
          Tip: this demo is static. For real bookings, integrate with a backend
          API.
        </div>
      </form>
    </aside>
  );
}

function Gallery() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSrc, setModalSrc] = useState("");

  const images = [
    {
      thumb:
        "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/8c60206f-98d0-533a-b39b-b40f36510771/004636b2-0a4d-57c9-90e3-15fef92e488e.jpg",
      full:
        "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/8c60206f-98d0-533a-b39b-b40f36510771/004636b2-0a4d-57c9-90e3-15fef92e488e.jpg",
    },
    {
      thumb:
        "https://st.perplexity.ai/estatic/0b226c450798410ac541646c86ec31afd840e5beab817a5d84fa821e7db61981ec84c3b4a3f072a7a2e1899c9fb06c6ecdfb59d0f6a86a920d92eca2de6dc1f4e93789d7b4d704d23144a98dfc1a9f97d22d5789630b4f117366c84265abdd3f01273a653de06a4133606917e1d38977",
      full:
        "https://st.perplexity.ai/estatic/0b226c450798410ac541646c86ec31afd840e5beab817a5d84fa821e7db61981ec84c3b4a3f072a7a2e1899c9fb06c6ecdfb59d0f6a86a920d92eca2de6dc1f4e93789d7b4d704d23144a98dfc1a9f97d22d5789630b4f117366c84265abdd3f01273a653de06a4133606917e1d38977",
    },
    {
      thumb:
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/97/01/ee/caption.jpg?w=900&h=-1&s=1",
      full:
        "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/97/01/ee/caption.jpg?w=900&h=-1&s=1",
    },
    {
      thumb:
        "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/09/47/bb/ef/tirumala-temple.jpg?w=900&h=500&s=1",
      full:
        "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/09/47/bb/ef/tirumala-temple.jpg?w=900&h=500&s=1",
    },
    {
      thumb:
        "https://theunitedindian.com/images/tirupati-balaji-hero.jpg",
      full:
        "https://theunitedindian.com/images/tirupati-balaji-hero.jpg",
    },
    {
      thumb:
        "https://static.toiimg.com/thumb/msid-113525211,imgsize-94678,width-400,resizemode-4/tirupati-balaji-temple.jpg",
      full:
        "https://static.toiimg.com/thumb/msid-113525211,imgsize-94678,width-400,resizemode-4/tirupati-balaji-temple.jpg",
    },
  ];

  return (
    <>
      <section
        style={{ maxWidth: 1100, margin: "0 auto", padding: 18 }}
        id="gallery"
      >
        <h3 style={{ color: "var(--accent)" }}>Gallery</h3>
        <p className="small-note">Tap an image to enlarge.</p>

        <div className="gallery-grid" style={{ marginTop: 10 }}>
          {images.map((img, idx) => (
            <img
              key={idx}
              src={img.thumb}
              alt={`temple${idx + 1}`}
              onClick={() => {
                setModalSrc(img.full);
                setModalOpen(true);
              }}
            />
          ))}
        </div>
      </section>

      {modalOpen && (
        <div
          className="modal open"
          aria-hidden={false}
          onClick={() => setModalOpen(false)}
        >
          <div className="box">
            <img src={modalSrc} alt="expanded" />
          </div>
        </div>
      )}
    </>
  );
}

function Donation() {
  const [amount, setAmount] = useState(500);

  const quicks = [100, 500, 1000, 2000];

  const handleDonate = () => {
    const amt = Number(amount || 0);
    if (amt <= 0) {
      alert("Enter a valid amount");
      return;
    }
    alert(
      `Thank you for your generous donation of ₹${amt}!\n\n(Demo only — integrate a payment gateway to accept real donations.)`
    );
  };

  return (
    <section
      style={{ maxWidth: 1100, margin: "0 auto", padding: 18 }}
      id="donate"
    >
      <h3 style={{ color: "var(--accent)" }}>Donation Portal</h3>
      <p className="small-note">
        Support the temple — pick a quick amount or enter your own.
      </p>

      <div
        style={{
          display: "flex",
          gap: 16,
          alignItems: "center",
          flexWrap: "wrap",
          marginTop: 12,
        }}
      >
        <div className="donation">
          {quicks.map((q) => (
            <div
              key={q}
              className="quick"
              onClick={() => setAmount(q)}
            >
              ₹{q}
            </div>
          ))}
        </div>

        <div>
          <label
            style={{ display: "block", fontWeight: 600, marginBottom: 6 }}
          >
            Custom Amount
          </label>
          <input
            id="donAmt"
            type="number"
            min="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div>
          <button className="btn primary" onClick={handleDonate}>
            Donate
          </button>
        </div>
      </div>
    </section>
  );
}

function Events() {
  const events = [
    {
      title: "Grand Pooja",
      date: "2025-12-05",
      time: "6:00 AM",
      desc: "Special collective pooja and prasadam distribution.",
    },
    {
      title: "Anniversary Festival",
      date: "2026-01-12",
      time: "7:00 PM",
      desc: "Cultural programs and dinner.",
    },
    {
      title: "Community Seva",
      date: "2026-02-20",
      time: "9:00 AM",
      desc: "Volunteer cleaning + donation drive.",
    },
    {
      title: "Children's Bhajan",
      date: "2026-03-15",
      time: "5:00 PM",
      desc: "Bhajan competition for children.",
    },
  ];

  return (
    <section
      style={{ maxWidth: 1100, margin: "0 auto", padding: 18 }}
      id="events"
    >
      <h3 style={{ color: "var(--accent)" }}>Event Calendar</h3>
      <p className="small-note">Upcoming events &amp; special poojas.</p>

      <div className="events" style={{ marginTop: 12 }}>
        {events.map((ev) => (
          <div className="event-card" key={ev.title}>
            <strong>{ev.title}</strong>
            <div style={{ color: "var(--muted)", marginTop: 6 }}>
              Date: {ev.date} • Time: {ev.time}
            </div>
            <div style={{ marginTop: 8 }}>{ev.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thanks! Your message was sent (demo).");
    e.target.reset();
  };

  return (
    <section
      style={{ maxWidth: 1100, margin: "0 auto", padding: 18 }}
      id="contact"
    >
      <h3 style={{ color: "var(--accent)" }}>Contact &amp; Location</h3>
      <p className="small-note">Find us, call us or drop a message.</p>

      <div className="contact-grid" style={{ marginTop: 12 }}>
        <div className="hero-card">
          <h4 style={{ marginTop: 0 }}>Temple Info</h4>
          <p style={{ margin: "6px 0", color: "var(--muted)" }}>
            Temple Name: Shri Example Mandir
          </p>
          <p style={{ margin: "6px 0", color: "var(--muted)" }}>
            Address: 123 Temple Road, City, State
          </p>
          <p style={{ margin: "6px 0", color: "var(--muted)" }}>
            Phone: +91 98765 43210
          </p>
          <p style={{ margin: "6px 0", color: "var(--muted)" }}>
            Email: info@exampletemple.org
          </p>

          <form
            id="contactForm"
            style={{ marginTop: 10 }}
            onSubmit={handleSubmit}
          >
            <label htmlFor="cname">Your name</label>
            <input id="cname" type="text" placeholder="Name" required />
            <label htmlFor="cemail">Email</label>
            <input
              id="cemail"
              type="email"
              placeholder="you@example.com"
              required
            />
            <label htmlFor="cmsg">Message</label>
            <textarea
              id="cmsg"
              placeholder="Your message..."
              required
            ></textarea>
            <div style={{ marginTop: 8 }}>
              <button className="btn primary" type="submit">
                Send Message
              </button>
            </div>
          </form>
        </div>

        <div>
          <div className="map-embed">
            <iframe
              width="100%"
              height="100%"
              frameBorder="0"
              src="https://www.youtube.com/embed/rT4eO7wXtqs?si=EYtAUDOg5IiPRYwj"
              allowFullScreen
              title="Temple location"
            ></iframe>
          </div>

          <div style={{ marginTop: 10 }} className="small-note">
            Opening hours: 5:30 AM – 9:00 PM daily
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="foot-inner">
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <div className="logo" style={{ width: 40, height: 40 }}>
            Om
          </div>
          <div>
            <strong>Shri Example Mandir</strong>
            <br />
            <span style={{ color: "var(--muted)" }}>
              123 Temple Road, City • +91 98765 43210
            </span>
          </div>
        </div>

        <div className="copyright">
          © <span>{year}</span> Shri Example Mandir • All rights
          reserved
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  // initialize from URL hash so http://localhost:5173/#gallery opens that tab
  const initialHash = window.location.hash.replace("#", "") || "home";
  const [activeTab, setActiveTab] = useState(initialHash);

  const renderTab = () => {
    switch (activeTab) {
      case "home":
      case "features":
        // Features is part of Hero card
        return <Hero />;
      case "gallery":
        return <Gallery />;
      case "booking":
        // Booking form is part of Hero; show Hero but user mainly sees form
        return <Hero />;
      case "events":
        return <Events />;
      case "donate":
        return <Donation />;
      case "contact":
        return <Contact />;
      default:
        return <Hero />;
    }
  };

  return (
    <div>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main>{renderTab()}</main>
      <Footer />
    </div>
  );
}
