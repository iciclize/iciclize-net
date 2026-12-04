import React from "react";

const scriptUrl = "https://cdn.iframe.ly/embed.js";

let scriptPromise;

function loadIframely() {
  if (typeof window === "undefined") return;

  if (window.iframely) {
    window.iframely.load();
    return;
  }

  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = scriptUrl;
      script.charset = "utf-8";
      script.onload = resolve;
      script.onerror = () => {
        scriptPromise = undefined;
        reject(new Error("Failed to load Iframely embed.js"));
      };
      document.head.appendChild(script);
    });
  }

  scriptPromise
    .then(() => window.iframely && window.iframely.load())
    .catch((error) => console.error(error));
}

export default class Iframely extends React.Component {
  componentDidMount() {
    loadIframely();
  }

  render() {
    return null;
  }
}
