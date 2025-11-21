import React from "react";
import { Link } from "react-scroll";
import { HiOutlineArrowRight } from "react-icons/hi";

const About = () => {
  return (
    <>
      <section className="about" id="about">
        <div className="container">
          <div className="banner">
            <div className="top">
              <h1 className="heading">ABOUT US</h1>
              <p>The only thing we're serious about is food.</p>
            </div>

            <p className="mid">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Provident possimus optio adipisci dolores impedit illum
              perferendis laudantium quod accusamus consequuntur consectetur.
            </p>

            {/* ✔ FIX: Use react-scroll + button + correct target */}
            <Link 
              to="menu" 
              smooth={true} 
              duration={500}
              offset={-50}
            >
              <button className="btn explore-btn">
                Explore Menu{" "}
                <span>
                  <HiOutlineArrowRight />
                </span>
              </button>
            </Link>
          </div>

          <div className="banner">
            <img src="/about.png" alt="about" />
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
