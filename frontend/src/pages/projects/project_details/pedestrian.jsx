import React from "react";
import { Link } from "react-router-dom";
import uwb from "./../../../assets/uwb.png";
import "./project.css";

export function Pedestrian() {
  return (
    <main className="nb-article">
      <Link to="/scratchpad" className="nb-article__back">← back to the scratchpad</Link>

      <h1>developing a pedestrian safety system</h1>
      <span className="nb-article__meta">
        DiTech Lab @ Columbia Engineering · mar – dec 2024 · swift, uwb, mqtt
      </span>

      <figure className="nb-article__figure tilt1">
        <span className="nb-tape nb-tape--left" aria-hidden="true"></span>
        <span className="nb-tape nb-tape--right" aria-hidden="true"></span>
        <img src={uwb} alt="Qorvo's DWM3001CDK UWB chip" />
        <figcaption>the Qorvo DWM3001CDK — the little chip doing the heavy lifting</figcaption>
      </figure>

      <h2>motive</h2>
      <p>
        In the US, 18% of all crash fatalities involve pedestrians, with 7,522 pedestrian deaths
        occurring in 2022 alone.<sup><a href="#footnote1">1</a></sup> This project is a proof of
        concept for a safety system that gets ahead of that. By analyzing a live camera feed of an
        intersection, Kalman filtering defines a &lsquo;danger zone&rsquo; in front of each moving
        vehicle — shaped by the current traffic-light status, the vehicle's direction, and its
        speed. If a pedestrian enters that zone, a notification is pushed to their phone (or any
        wearable) warning them of imminent danger.
      </p>

      <h2>overview</h2>
      <p>
        The testbed was the intersection at 120th Street and Amsterdam Avenue, where a live camera
        was set up for monitoring. I contributed as a student researcher under Professor Sharon Di
        and PhD candidate Yongjie Fu. My main responsibility was building the app component from
        scratch: a Swift app wired to an MQTT broker to continuously pull danger-zone updates, plus
        the localization software that pinpoints pedestrians using UWB.
      </p>

      <h2>the hard parts</h2>
      <ul>
        <li>
          The whole premise collapses if latency is high. MQTT's lightweight protocol kept data
          moving fast between app and server, so danger-zone updates and warnings arrive in real
          time — when they're still useful.
        </li>
        <li>
          A phone's GPS (±5m) can't tell the sidewalk from the crosswalk. UWB chips measure
          chip-to-chip distance to about ±10cm, so I set up four anchors and triangulated each
          pedestrian's exact position with a least-squares algorithm.
        </li>
      </ul>

      <div className="nb-article__footnote">
        <p id="footnote1">
          1.{' '}
          <a
            href="https://www.iihs.org/topics/fatality-statistics/detail/pedestrians#:~:text=Posted%20June%202024.-,Trends,their%20lowest%20point%20in%202009."
            target="_blank"
            rel="noopener noreferrer"
          >
            IIHS Pedestrian Fatality Statistics
          </a>
        </p>
      </div>
    </main>
  );
}

export default Pedestrian;
