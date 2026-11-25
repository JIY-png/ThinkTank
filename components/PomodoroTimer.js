"use client";

import { useState, useEffect } from "react";
import { PlayIcon, PauseIcon, ArrowUturnLeftIcon, BellAlertIcon, XMarkIcon } from "@heroicons/react/24/solid";

const MODES = {
  focus: { label: "Focus", seconds: 25 * 60 },
  break: { label: "Break", seconds: 5 * 60 },
};

// Three short beeps using the Web Audio API.
function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.35, 0.7].forEach((t) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = 880;
      gain.gain.value = 0.2;
      osc.connect(gain).connect(ctx.destination);
      osc.start(ctx.currentTime + t);
      osc.stop(ctx.currentTime + t + 0.2);
    });
    setTimeout(() => ctx.close(), 1500);
  } catch {}
}

function formatTime(total) {
  const m = String(Math.floor(total / 60)).padStart(2, "0");
  const s = String(total % 60).padStart(2, "0");
  return `${m}:${s}`;
}

export default function PomodoroTimer() {
  const [alertMsg, setAlertMsg] = useState("");
  const [mode, setMode] = useState("focus");
  const [left, setLeft] = useState(MODES.focus.seconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setLeft((l) => l - 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  // When time runs out, stop and switch to the other mode.
  useEffect(() => {
    if (left > 0) return;
    const next = mode === "focus" ? "break" : "focus";
    const msg = mode === "focus" ? "Focus session done! Time for a break." : "Break is over! Back to studying.";
    setAlertMsg(msg);
    beep();
    if (typeof Notification !== "undefined" && Notification.permission === "granted") {
      new Notification("ThinkTank", { body: msg });
    }
    setMode(next);
    setLeft(MODES[next].seconds);
    setRunning(false);
  }, [left, mode]);

  const time = formatTime(left);

  useEffect(() => {
    document.title = running ? `${time} ${MODES[mode].label} | ThinkTank` : "Timer | ThinkTank";
  }, [time, mode, running]);

  function toggleRunning() {
    if (!running && typeof Notification !== "undefined" && Notification.permission === "default") {
      Notification.requestPermission();
    }
    setAlertMsg("");
    setRunning((r) => !r);
  }

  function choose(m) {
    setAlertMsg("");
    setMode(m);
    setLeft(MODES[m].seconds);
    setRunning(false);
  }


  return (
    <div className="timer">
      {alertMsg && (
        <div className="timer-alert" role="alert">
          <BellAlertIcon className="btn-icon" aria-hidden="true" />
          <span>{alertMsg}</span>
          <button onClick={() => setAlertMsg("")} aria-label="Dismiss alert" className="alert-close">
            <XMarkIcon className="btn-icon" />
          </button>
        </div>
      )}
      <div className="chips">
        {Object.entries(MODES).map(([key, m]) => (
          <button key={key} className={`chip${mode === key ? " active" : ""}`} onClick={() => choose(key)}>
            {m.label}
          </button>
        ))}
      </div>
      <div className="timer-display" role="timer" aria-live="off">{time}</div>
      <div className="timer-controls">
        <button className="button" onClick={toggleRunning}>
          {running ? <PauseIcon className="btn-icon" /> : <PlayIcon className="btn-icon" />}
          {running ? "Pause" : "Start"}
        </button>
        <button className="button secondary" onClick={() => choose(mode)}>
          <ArrowUturnLeftIcon className="btn-icon" /> Reset
        </button>
      </div>
    </div>
  );
}
