import React, {useContext} from "react";
import "./WorkExperience.scss";
import {workExperiences} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";
import LanguageContext from "../../contexts/LanguageContext";

export default function WorkExperience() {
  const {isDark} = useContext(StyleContext);
  const {language} = useContext(LanguageContext);
  if (workExperiences.display) {
    return (
      <div id="experience">
        <Fade bottom duration={1000} distance="20px">
          <div className="experience-container" id="workExperience">
            <div>
              <h1 className="experience-heading">
                {workExperiences.title[language]}
              </h1>
              <div className="experience-cards-div">
                {workExperiences.experience.map((card, i) => {
                  return (
                    <article
                      key={i}
                      className={
                        isDark
                          ? "research-entry research-entry-dark"
                          : "research-entry"
                      }
                    >
                      <p className="research-date">{card.date[language]}</p>
                      <h2>{card.role[language]}</h2>
                      <p className="research-description">
                        {card.desc[language]}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </Fade>
      </div>
    );
  }
  return null;
}
