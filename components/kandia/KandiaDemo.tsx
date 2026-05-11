"use client";

import { useState } from "react";
import EntryPage from "./EntryPage";
import DemoDashboard from "./DemoDashboard";

export default function KandiaDemo() {
  const [demoStarted, setDemoStarted] = useState(false);

  if (demoStarted) {
    return <DemoDashboard onBack={() => setDemoStarted(false)} />;
  }

  return <EntryPage onStartDemo={() => setDemoStarted(true)} />;
}