import "./Intro.css";
import { Github, Linkedin, Twitter, Instagram } from "lucide-react";

const Intro = () => {
  const socialLinks = [
    { href: "https://github.com/rambey-coder", icon: Github },
    { href: "https://linkedin.com/in/ramadan-bello-584a21237", icon: Linkedin },
    { href: "https://twitter.com/Rambeybello", icon: Twitter },
    { href: "https://www.instagram.com/rambey9/", icon: Instagram },
  ];

  return (
    <div className="intro-container">
      <div className="sub-container">
        <div className="block-flex">
          <p>Hi, my name is</p>
          <h2>Bello Ramadan.</h2>
          <h3>SOFTWARE ENGINEER — BACKEND & SYSTEMS.</h3>
          <p>
            I build production web and mobile applications, and I work on the
            layer underneath them. Four years of shipping React, TypeScript,
            React Native and Flutter on live products, now paired with Go and
            PostgreSQL backend engineering: transactional correctness, explicit
            concurrency control and tests that prove the behaviour. I solve data
            structures and algorithms problems in C++, and I study computer
            architecture, operating systems and databases alongside my Computer
            Science degree.
          </p>

          <a className="button" href="/cv.pdf" target="_blank" rel="noreferrer">
            View CV
          </a>

          <a
            className="button"
            href="https://github.com/rambey-coder"
            target="_blank"
            rel="noreferrer">
            GitHub
          </a>
        </div>

        <div className="side1">
          {socialLinks.map(({ href, icon: Icon }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-link">
              <Icon size={25} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Intro;
