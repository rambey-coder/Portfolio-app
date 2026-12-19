import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="abt-container" id="about">
      <div className="sub-abt">
        <div className="first">
          <h1> About Me. </h1>
          <div></div>
        </div>
        <div className="general-card">
          <div className="card1">
            <p>
              Software engineer with four years of professional experience
              building and shipping production web and mobile applications in
              React, TypeScript, React Native and Flutter. Most recently a core
              front-end contributor to a live telemedicine platform, working
              across patient, doctor, lab and hospital roles.
            </p>
            <p>
              I am deliberately moving down the stack into backend and systems
              engineering, and that work is Go and PostgreSQL: REST API design,
              schema modelling, transactions, row-level locking, idempotency and
              authentication. My APIs are backed by table-driven unit tests,
              integration tests against a real PostgreSQL instance and
              concurrency tests run under the race detector, because correctness
              is the part of backend work that actually matters.
            </p>
            <p>
              Alongside my degree I solve data structures and algorithms
              problems in C++, reasoning about time and space complexity instead
              of memorising solutions, and I study computer architecture,
              operating systems and databases so I understand how the systems I
              write behave underneath the abstraction.
            </p>
            <p>
              I use AI tooling as an execution accelerator for scaffolding,
              boilerplate, test generation and refactoring, and I hold one rule:
              generated code is a draft, never a decision. Everything I ship has
              been read, tested and usually rewritten first.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
