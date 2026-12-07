import React from "react";
import "./AchievementCard.scss";

export default function AchievementCard({cardInfo, isDark}) {
  function openUrlInNewTab(url, name) {
    if (!url) {
      console.log(`URL for ${name} not found`);
      return;
    }
    var win = window.open(url, "_blank");
    win.focus();
  }

  return (
    <div className={isDark ? "dark-mode certificate-card" : "certificate-card"}>
      {(cardInfo.image || cardInfo.icon) && (
        <div className="certificate-image-div">
          {cardInfo.image ? (
            <img
              src={cardInfo.image}
              alt={cardInfo.imageAlt || "Card Thumbnail"}
              className="card-image"
            ></img>
          ) : (
            <i
              className={`${cardInfo.icon} certificate-icon`}
              aria-hidden="true"
            ></i>
          )}
        </div>
      )}
      <div className="certificate-detail-div">
        <h5 className={isDark ? "dark-mode card-title" : "card-title"}>
          {cardInfo.title}
        </h5>
        <p className={isDark ? "dark-mode card-subtitle" : "card-subtitle"}>
          {cardInfo.description}
        </p>
      </div>
      <div className="certificate-card-footer">
        {cardInfo.footer.map((v, i) => {
          return (
            <span
              key={i}
              className={
                isDark ? "dark-mode certificate-tag" : "certificate-tag"
              }
              onClick={() => openUrlInNewTab(v.url, v.name)}
              role="link"
              tabIndex={0}
              onKeyDown={event => {
                if (event.key === "Enter" || event.key === " ") {
                  openUrlInNewTab(v.url, v.name);
                }
              }}
            >
              {v.name}
            </span>
          );
        })}
      </div>
    </div>
  );
}
