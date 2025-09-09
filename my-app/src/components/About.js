import { react } from "react";
import "./AboutStyles.css";

function About() {
  return (
    <>
      <div className="main">
        <h1>V.P. College</h1>
      </div>
      {/* <div>
        <img src="https://www.msudenver.edu/wp-content/uploads/2021/06/Spring-Commencement-May-4-20210208-scaled.jpg" />
        <aside>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius
            inventore fuga corporis expedita dolor possimus accusamus distinctio
            earum quaerat necessitatibus? Veritatis natus tempora amet
            consequuntur nesciunt provident necessitatibus quibusdam et.
          </p>
        </aside>
      </div> */}

      <div className="image-left">
        <img
          src="https://st2.depositphotos.com/1001201/8547/i/450/depositphotos_85474006-stock-photo-target-hit-by-arrows.jpg"
          alt="Text with image example"
        />
        <div>
          <h2> Aim </h2>
          <p>
            An aim statement is a clear, explicit summary of what your team
            hopes to achieve over a specific amount of time including the
            magnitude of change you will achieve. The aim statement guides your
            work by establishing what success looks like. Research shows teams
            who develop a good aim perform better. A good aim statement captures
            the voice of the customer, of those we serve. It provides alignment
            of multiple stakeholders, helps keep the team focused on the tasks
            at hand, creates the urgency to accomplish the goal, provides a
            vision of what success looks like, and serves as a predictor of
            success.
          </p>
        </div>
      </div>

      <div class="image-right">
        <img
          src="data:image/jpeg;base64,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  "
          alt="Text with image example"
        />

        <div>
          <h2> Mission </h2>
          <p>
            We foster our students ' love for learning, encourage them to try
            new and exciting things, and give them a solid foundation to build
            on. Our vision is to develop well rounded, confident and responsible
            individuals who aspire to achieve their full potential. We will do
            this by providing a welcoming, happy, safe, and supportive learning
            environment in which everyone is equal and all achievements are
            celebrated. We believe that a happy child is a successful one. We
            are committed to providing a positive, safe and stimulating
            environment for children to learn, where all are valued. We intend
            that all children should enjoy their learning, achieve their
            potential and become independent life-long learners. Our early
            learning center exists to provide a safe, developmentally, inclusive
            environment for toddlers, preschool, kindergarten and school age
            children.
          </p>
        </div>
      </div>
    </>
  );
}

export default About;
