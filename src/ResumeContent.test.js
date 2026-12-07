import React from "react";
import {renderToStaticMarkup} from "react-dom/server";
import LanguageContext from "./contexts/LanguageContext";
import StyleContext from "./contexts/StyleContext";
import Projects from "./containers/projects/Projects";
import WorkExperience from "./containers/workExperience/WorkExperience";
import Achievement from "./containers/achievement/Achievement";
import Education from "./containers/education/Education";

it.each(["en", "zh"])(
  "renders resume additions in %s without empty project links",
  language => {
    const markup = renderToStaticMarkup(
      <LanguageContext.Provider value={{language}}>
        <StyleContext.Provider value={{isDark: false}}>
          <Education />
          <WorkExperience />
          <Projects />
          <Achievement />
        </StyleContext.Provider>
      </LanguageContext.Provider>
    );
    const container = document.createElement("div");
    container.innerHTML = markup;
    expect(container.textContent).toContain("3.98 / 4.00");
    expect(container.textContent).toContain("quant-reproduction");
    expect(container.textContent).toContain("0.0604");
    expect(container.textContent).toContain("13.93%");
    expect(container.textContent).toContain(
      language === "en" ? "Zenglin Xu" : "徐增林"
    );
    expect(container.textContent).toContain(
      language === "en" ? "Third Prize, Shanghai Division" : "上海赛区三等奖"
    );
    expect(container.querySelectorAll(".project-card")).toHaveLength(4);
    expect(container.querySelectorAll(".project-link")).toHaveLength(2);
    expect(container.querySelector('a[href=""]')).toBeNull();
    expect(container.querySelector('[class*="undefined"]')).toBeNull();
  }
);
