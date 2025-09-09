import React, { useState } from "react";
import { Verb } from "../types";

type Props = {
  verbs: Verb[];
  onAdd: (englishMean: string, vietnameseMean: string) => void;
};

export default function AddVerbForm({ verbs, onAdd }: Props) {
  const [eng, setEng] = useState("");
  const [vn, setVn] = useState("");
  const [errors, setErrors] = useState<{ eng?: string; vn?: string }>({});

  const validate = () => {
    const e: typeof errors = {};
    if (!eng.trim()) e.eng = "Động từ tiếng Anh không được để trống";
    else if (
      verbs.some(
        (v) => v.englishMean.trim().toLowerCase() === eng.trim().toLowerCase()
      )
    )
      e.eng = "Động từ tiếng Anh đã tồn tại";
    if (!vn.trim()) e.vn = "Nghĩa tiếng Việt không được để trống";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onAdd(eng.trim(), vn.trim());
    setEng("");
    setVn("");
    setErrors({});
  };

  return (
    <section className="bg-white rounded-lg shadow-md p-5 mb-6">
      <h2 className="text-green-700 font-bold text-xl mb-4">+ Thêm từ mới</h2>
      <form onSubmit={handleSubmit} className="flex gap-3">
        <input
          value={eng}
          onChange={(e) => setEng(e.target.value)}
          placeholder="Động từ tiếng Anh"
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2"
        />
        <input
          value={vn}
          onChange={(e) => setVn(e.target.value)}
          placeholder="Nghĩa tiếng Việt"
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2"
        />
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          Thêm
        </button>
      </form>
      <div className="mt-2 space-y-1">
        {errors.eng && <p className="text-red-500 text-sm">{errors.eng}</p>}
        {errors.vn && <p className="text-red-500 text-sm">{errors.vn}</p>}
      </div>
    </section>
  );
}
