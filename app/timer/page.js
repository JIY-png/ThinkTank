import PomodoroTimer from "@/components/PomodoroTimer";

export const metadata = { title: "Timer" };

export default function TimerPage() {
  return (
    <>
      <h1>Pomodoro Timer</h1>
      <p>Focus for 25 minutes, then take a 5-minute break.</p>
      <PomodoroTimer />
    </>
  );
}
