import React, { useState, useEffect } from "react";

// The Header component, self-contained within this file.
const Header = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownItems = [
    { label: "Thrust Area", key: "thrust-area", href: "#" },
    {
      label: "On Going Research Projects",
      key: "ongoing-research-projects",
      href: "#",
    },
    {
      label: "Completed Research Projects",
      key: "completed-research-projects",
      href: "#",
    },
    { label: "Joint Project", key: "joint-project", href: "#" },
    {
      label: "Important Laboratories",
      key: "important-laboratories",
      href: "/laboratories",
    },
    {
      label: "Departmental Committees",
      key: "departmental-committees",
      href: "#",
    },
    {
      label: "Alumni Relations",
      key: "alumni-relations",
      href: "/alumni-relations",
    },
  ];

  useEffect(() => {
    // Closes the dropdown when the user clicks outside of it.
    const handleClickOutside = (e) => {
      if (
        !e.target.closest(".dropdown-toggle") &&
        !e.target.closest(".dropdown-menu")
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <style>{`
        /* --- HEADER STYLES --- */
        .amu-header-horizontal {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #ffffff;
          border-radius: 20px;
          padding: 12px 20px;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
          flex-wrap: wrap; /* Allows items to wrap to a new line on small screens */
        }

        .amu-left {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .amu-left img {
          height: 45px;
        }

        .amu-title {
          font-weight: bold;
          font-size: 1.2em;
          color: #004d40;
        }

        .amu-nav {
          display: flex;
          gap: 16px;
          align-items: center;
          flex-wrap: wrap;
        }

        .amu-nav-link, .dropdown-toggle {
          text-decoration: none;
          color: #004d40;
          font-weight: 600;
          font-size: 0.95em;
          cursor: pointer;
          transition: color 0.2s ease-in-out;
        }

        .amu-nav-link:hover, .dropdown-toggle:hover {
          color: #00796b;
        }

        .dropdown-wrapper {
          position: relative;
        }

        .dropdown-menu {
          position: absolute;
          background: white;
          border: 1px solid #ccc;
          border-radius: 8px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          padding: 10px;
          top: 100%;
          right: 0;
          z-index: 999;
          min-width: 250px;
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .dropdown-menu-item {
          display: block;
          padding: 8px;
          color: #004d40;
          text-decoration: none;
          font-size: 14px;
          transition: background-color 0.2s ease-in-out;
        }

        .dropdown-menu-item:hover {
          background: #e0f2f1;
          border-radius: 4px;
        }

        /* Responsive adjustments for the header on tablets and mobile devices */
        @media (max-width: 768px) {
          .amu-header-horizontal {
            flex-direction: column;
            align-items: flex-start;
            padding: 15px;
          }
          .amu-left {
            margin-bottom: 15px;
          }
          .amu-nav {
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
            width: 100%;
          }
          .amu-nav-link, .dropdown-toggle {
            width: 100%;
            text-align: left;
            padding: 8px 0;
          }
          .dropdown-wrapper {
            width: 100%;
          }
          .dropdown-menu {
            position: static;
            width: 100%;
            box-shadow: none;
            border: none;
            padding: 0;
            margin-top: 5px;
            background: #f8f8f8;
          }
          .dropdown-menu-item {
            padding-left: 15px;
          }
        }

        /* Further adjustments for very small mobile devices */
        @media (max-width: 480px) {
          .amu-title {
            font-size: 1em;
            text-align: center;
            width: 100%;
          }
          .amu-left {
            flex-direction: column;
          }
          .amu-left img {
            height: 35px;
          }
        }
      `}</style>
      <header className="amu-header-horizontal">
        <div className="amu-left">
          <img
            src="https://amubuddy.com/wp-content/uploads/2023/06/amu-logo.jpg"
            alt="AMU Logo"
            className="amu-logo"
          />
          <span className="amu-title">Aligarh Muslim University</span>
        </div>
        <nav className="amu-nav">
          <a href="/" className="amu-nav-link">
            Home
          </a>
          <a href="/about" className="amu-nav-link">
            About
          </a>
          <a href="/programs" className="amu-nav-link">
            Programs
          </a>
          <a href="/faculty" className="amu-nav-link">
            Faculty
          </a>
          <a href="/contact" className="amu-nav-link">
            Contact
          </a>
          <div className="dropdown-wrapper">
            <span
              className="dropdown-toggle"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              Links ▼
            </span>
            {showDropdown && (
              <div className="dropdown-menu">
                {dropdownItems.map((item) => (
                  <a
                    href={item.href}
                    key={item.key}
                    className="dropdown-menu-item"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </nav>
      </header>
      <div className="amu-underline"></div>
    </>
  );
};

// The Footer component, self-contained within this file.
const Footer = () => {
  return (
    <>
      <style>{`
        /* --- FOOTER STYLES --- */
        .amu-footer {
          background-color: #ffffff;
          color: #004d40;
          padding: 20px 0;
          margin-top: auto;
          border-top-left-radius: 20px;
          border-top-right-radius: 20px;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
        }

        .footer-container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 20px;
          display: grid; /* Changed to use CSS Grid */
          grid-template-columns: 1fr 1fr; /* Two columns for desktop */
          gap: 20px;
          align-items: center;
        }

        .footer-left {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .footer-logo {
          height: 50px;
        }

        .footer-text {
          font-size: 0.9em;
          line-height: 1.6;
          color: #004d40;
        }

        .footer-right {
          text-align: right;
          font-size: 0.85em;
          color: #004d40;
        }

        /* Responsive adjustments for the footer on tablets and mobile devices */
        @media (max-width: 768px) {
          .amu-footer {
            padding: 15px 0;
          }
          .footer-container {
            grid-template-columns: 1fr; /* Single column on small screens */
            justify-items: center; /* Center items horizontally */
            text-align: center;
            padding: 0 15px;
          }
          .footer-left {
            flex-direction: column;
            gap: 10px;
            margin-bottom: 10px;
          }
          .footer-logo {
            margin-bottom: 5px;
          }
        }
      `}</style>
      <footer className="amu-footer">
        <div className="footer-container">
          <div className="footer-left">
            <p className="footer-text">
              &copy; {new Date().getFullYear()} Aligarh Muslim University. All
              Rights Reserved.
            </p>
          </div>
          <div className="footer-right">
            <p>Designed and Developed by Department of Computer Science</p>
            <p>Contact: info@amu.ac.in</p>
          </div>
        </div>
      </footer>
    </>
  );
};

const Layout = ({ children }) => {
  return (
    <>
      <style>{`
        /* Global Styles (apply to the entire page body) */
        body {
          margin: 0;
          font-family: 'Segoe UI', sans-serif;
          background: #ffffff;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        /* Main content area styling */
        .main-content-wrapper {
          flex-grow: 1;
          max-width: 1100px;
          margin: 20px auto;
          padding: 0 20px;
          width: 100%;
        }

        .amu-underline {
          height: 4px;
          background: #004d40;
          width: 100%;
          border-bottom-left-radius: 4px;
          border-bottom-right-radius: 4px;
          margin-bottom: 20px;
        }
      `}</style>
      <Header />
      <main className="main-content-wrapper">{children}</main>
      <Footer />
    </>
  );
};

// --- M.C.A. TOPPERS TABLE COMPONENT ---
const MCAToppersTable = () => {
  // Data for M.C.A. Toppers
  const mcaToppersData = [
    { sno: 1, name: "Priti Bala", year: "1986" },
    { sno: 2, name: "Ashwni Sapra", year: "1987" },
    { sno: 3, name: "Narinder Singh Arneja", year: "1988" },
    { sno: 4, name: "Md. Shahid Jamil", year: "1989" },
    { sno: 5, name: "Joity Mathur", year: "1990" },
    { sno: 6, name: "Jamshed Siddiqui", year: "1991" },
    { sno: 7, name: "Azimuddin Khan", year: "1992" },
    { sno: 8, name: "Syed Mohammad Ahmad Ali", year: "1993" },
    { sno: 9, name: "Aasim Zafar", year: "1994" },
    { sno: 10, name: "Rabiul Awal Hossain", year: "1995" },
    { sno: 11, name: "Arman Rasool Faridi", year: "1996" },
    { sno: 12, name: "Sadre Alam", year: "1997" },
    { sno: 13, name: "Nilofer Perwaiz", year: "1998" },
    { sno: 14, name: "Tehseen Ahmad", year: "1990" },
    { sno: 15, name: "Rajeev Khurana", year: "2000" },
    { sno: 16, name: "Rahul Gupta", year: "2001" },
    { sno: 17, name: "S.M. Firoz Ashraf", year: "2002" },
    { sno: 18, name: "Prakriti Srivastava", year: "2003" },
    { sno: 19, name: "Pragya Gupta", year: "2004" },
    { sno: 20, name: "Imran Khan", year: "2005" },
    { sno: 21, name: "Baby Sultana", year: "2006" },
    { sno: 22, name: "Md. Shadab", year: "2007" },
    { sno: 23, name: "Megha Varshney", year: "2008" },
    { sno: 24, name: "Vinti Agarwal", year: "2009" },
    { sno: 25, name: "Ankita Paliwal", year: "2010" },
    { sno: 26, name: "Halima Naim", year: "2011" },
    { sno: 27, name: "Swati Agarwal", year: "2012" },
    { sno: 28, name: "Arshi Mustafa", year: "2013" },
    { sno: 29, name: "Shalini Agarwal", year: "2014" },
    { sno: 30, name: "Faraz Masood", year: "2015" },
    { sno: 31, name: "Neha Agarwal", year: "2016" },
    { sno: 32, name: "Amrish Sinha", year: "2017" },
    { sno: 33, name: "Vivek Gaur", year: "2018" },
    { sno: 34, name: "Dimple Varshney", year: "2019" },
    { sno: 35, name: "Alia Khursheed", year: "2020" },
    { sno: 36, name: "Romesh Varshney", year: "2021" },
    { sno: 37, name: "Sufi Rain", year: "2022" },
    { sno: 38, name: "Vrinda Sharma", year: "2023" },
    { sno: 39, name: "Lavina Varshney", year: "2023" },
  ];

  return (
    <div className="table-container">
      <style>{`
        /* --- STYLES FOR THE M.C.A. TOPPERS TABLE --- */
        .table-container {
          padding: 20px;
          background-color: #ffffff;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          overflow-x: auto; /* Ensures horizontal scrolling on small screens if needed */
        }
        
        .table-title {
          font-size: clamp(1.5rem, 5vw, 2.5rem); /* Responsive font size */
          font-weight: bold;
          color: #004d40;
          margin-bottom: 2rem;
          text-align: center;
        }

        .toppers-table {
          width: 100%;
          border-collapse: collapse;
          border-radius: 8px;
          overflow: hidden;
        }

        .toppers-table th, .toppers-table td {
          padding: 12px 15px;
          text-align: left;
          border-bottom: 1px solid #e0f2f1;
        }

        .toppers-table thead th {
          background-color: #004d40;
          color: #ffffff;
          font-weight: bold;
          text-transform: uppercase;
        }

        .toppers-table tbody tr:nth-child(even) {
          background-color: #f8f8f8;
        }

        .toppers-table tbody tr:hover {
          background-color: #e0f2f1;
          cursor: pointer;
        }

        /* Responsive adjustments for the table on mobile devices */
        @media (max-width: 600px) {
          .toppers-table {
            border: none;
          }
          .toppers-table thead {
            display: none; /* Hides the table header on mobile */
          }
          .toppers-table tbody, .toppers-table tr {
            display: block; /* Stacks the table elements */
            width: 100%;
          }
          .toppers-table tr {
            margin-bottom: 15px;
            border: 1px solid #e0f2f1;
            border-radius: 8px;
            box-shadow: 0 2px 5px rgba(0,0,0,0.05);
            display: flex;
            flex-direction: column;
            padding: 10px;
          }
          .toppers-table td {
            text-align: left;
            position: relative;
            padding-left: 140px; /* Space for the data-label */
            border: none;
            display: block;
            word-break: break-word; /* Prevents long names from overflowing */
          }
          .toppers-table td::before {
            content: attr(data-label);
            position: absolute;
            left: 10px;
            top: 50%;
            transform: translateY(-50%);
            width: 120px; /* Fixed width for the label */
            font-weight: bold;
            color: #004d40;
            white-space: nowrap; /* Prevents label from wrapping */
          }
          .toppers-table tbody tr:hover {
            background-color: transparent; /* Remove hover background on stacked view */
          }
        }

        /* Further adjustments for smaller screens */
        @media (max-width: 480px) {
          .toppers-table td {
            padding-left: 120px;
          }
          .toppers-table td::before {
            width: 100px;
          }
        }
      `}</style>
      <h1 className="table-title">M.C.A. Toppers</h1>
      <table className="toppers-table">
        <thead>
          <tr>
            <th>S. No.</th>
            <th>Name of the Students</th>
            <th>Year of Passing</th>
          </tr>
        </thead>
        <tbody>
          {mcaToppersData.map((topper, index) => (
            <tr key={index}>
              <td data-label="S. No.">{topper.sno}</td>
              <td data-label="Name of the Students">{topper.name}</td>
              <td data-label="Year of Passing">{topper.year}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const App = () => {
  return (
    <Layout>
      <MCAToppersTable />
    </Layout>
  );
};

export default App;
