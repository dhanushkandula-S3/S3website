import { useState } from "react";
import "./How.css";
import Listen from "./listen";
import Imagine from "./imagine";
import Build from "./Build";
import Prove from "./Prove";
import Launch from "./Launch";

const How = () => {
  const [activeStep, setActiveStep] = useState(null);

  return (
    <section className="how-section">
      <div className="how">
        <h1 className="h1">How we build</h1>
        <p className="p1">From a real problem to a product people use.</p>
      </div>
      <div className="right">
        <p>
          Every S3 product follows the same path. The dial turns one notch at a
          time, and nothing moves forward until the people it's built for say it
          works.
        </p>
        <div className="steps">
          <div className="step">
            <h2>
              <button
                type="button"
                aria-expanded={activeStep === "listen"}
                onClick={() =>setActiveStep((current) => current === "listen" ? null : "listen")
                }>1.Listen</button>
            </h2>
          </div>
        
          <div className="step">
            <h2>
              <button
                type="button"
                aria-expanded={activeStep === "imagine"}
                onClick={() =>
                  setActiveStep((current) => current === "imagine" ? null : "imagine")
                }
              >
                2.Imagine
              </button>
            </h2>
          </div>
            <div className="step">
            <h2>
                <button
                type="button"
                aria-expanded={activeStep === "build"}
                onClick={() =>
                    setActiveStep((current) => current === "build" ? null : "build")
                }
                >
                3. Build
                </button>
            </h2>
            </div>
            <div className="step">
            <h2>
                <button
                type="button"
                aria-expanded={activeStep === "prove"}
                onClick={() =>
                    setActiveStep((current) => current === "prove" ? null : "prove")
                }
                >
                4. Prove
                </button>
            </h2>
            </div>
            <div className="step">
            <h2>
                <button
                type="button"
                aria-expanded={activeStep === "launch"}
                onClick={() =>
                    setActiveStep((current) => current === "launch" ? null : "launch")
                }
                >
                5.Launch
                </button>
            </h2>
            </div>

        
          {activeStep && (
            <div className="step-content">
              {activeStep === "listen" ? <Listen /> : activeStep === "imagine" ? <Imagine /> : activeStep === "build" ? <Build /> : activeStep === "prove" ? <Prove /> : <Launch />}
            </div>
          )}
        </div>
        </div>
    </section>
  );
};

export default How;