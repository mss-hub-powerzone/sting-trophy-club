"use client";
import { useState } from "react";

const clips = [
  { id: "1_0jMvAL6tbhFBBLlHXCBDOsNADxUaTpT", name: "What Works", time: "1:38",
    cue: "On our second goal, watch the runs ahead of the ball. Who gives the passer an option?" },
  { id: "1T9o0XBj9obv5932GXPtIeO_FIURSBx1B", name: "Work-Ons", time: "2:14",
    cue: "Watch our back line as their passer looks up. When should we start dropping?" },
];

export default function Player() {
  const [index, select] = useState(0);
  const clip = clips[index];
  const url = "https://drive.google.com/file/d/" + clip.id;
  return <div id="watch">
    <div className="filmChoices" role="group" aria-label="Choose a clip">
      {clips.map((item, i) => <button key={item.id} aria-pressed={index === i} onClick={() => select(i)}>
        {item.name} <small>{item.time}</small>
      </button>)}
    </div>
    <iframe key={clip.id} src={url + "/preview"} title={clip.name} allow="autoplay; fullscreen" allowFullScreen />
    <p aria-live="polite">{clip.cue}</p>
    <div className="filmMeta"><span>3:52 total · Silent</span>
      <a href={url + "/view"} target="_blank" rel="noreferrer">Open in Drive ↗</a>
    </div>
  </div>;
}
