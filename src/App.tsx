import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import AddVerbForm from "./components/VerbForm";
import VerbList from "./components/VerbList";
import { Verb } from "./types";

const LS_KEY = "vocab_verbs_v1";

function App() {
  const [verbs, setVerbs] = useState<Verb[]>([]);
  const [nextId, setNextId] = useState(1);

  useEffect(() => {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      try {
        const parsed: Verb[] = JSON.parse(raw);
        setVerbs(parsed);
        const maxId = parsed.reduce((m, v) => Math.max(m, v.id), 0);
        setNextId(maxId + 1);
      } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(verbs));
  }, [verbs]);

  const addVerb = (englishMean: string, vietnameseMean: string) => {
    const newVerb: Verb = { id: nextId, englishMean, vietnameseMean };
    setVerbs((s) => [newVerb, ...s]);
    setNextId((n) => n + 1);
  };

  const deleteVerb = (id: number) => {
    setVerbs((s) => s.filter((v) => v.id !== id));
  };

  const updateVerb = (
    id: number,
    englishMean: string,
    vietnameseMean: string
  ) => {
    setVerbs((s) =>
      s.map((v) =>
        v.id === id ? { ...v, englishMean, vietnameseMean } : v
      )
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Header />
      <AddVerbForm verbs={verbs} onAdd={addVerb} />
      <VerbList verbs={verbs} onDelete={deleteVerb} onUpdate={updateVerb} />
    </div>
  );
}

export default App;
