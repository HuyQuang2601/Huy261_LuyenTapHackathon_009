import React, { useState } from "react";
import { Verb } from "../types";

type Props = {
  verb: Verb;
  verbs: Verb[];
  onCancel: () => void;
  onSave: (englishMean: string, vietnameseMean: string) => void;
};

export default function EditModal({ verb, verbs, onCancel, onSave }: Props) {
  const [eng, setEng] = useState(verb.englishMean);
  const [vn, setVn] = useState(verb.vietnameseMean);
  const [errors, setErrors] = useState<{ eng?: string; vn?: string }>({});

  const validate = () => {
    const e: typeof errors = {};
    if (!eng.trim()) e.eng = "Động từ tiếng Anh không được để trống";
    else if (
      verbs.some(
        (v) =>
          v.id !== verb.id &&
          v.englishMean.trim().toLowerCase() === eng.trim().toLowerCase()
      )
    )
      e.eng = "Động từ tiếng Anh đã tồn tại";
    if (!vn.trim()) e.vn = "Nghĩa tiếng Việt không được để trống";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    onSave(eng.trim(), vn.trim());
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
        <h3 className="text-lg font-semibold mb-4 text-green-700">
          Cập nhật động từ
        </h3>
        <input
          value={eng}
          onChange={(e) => setEng(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-2"
          placeholder="Động từ tiếng Anh"
        />
        {errors.eng && <p className="text-red-500 text-sm mb-2">{errors.eng}</p>}
        <input
          value={vn}
          onChange={(e) => setVn(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-2"
          placeholder="Nghĩa tiếng Việt"
        />
        {errors.vn && <p className="text-red-500 text-sm mb-2">{errors.vn}</p>}
        <div className="flex justify-end gap-3 mt-4">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400"
          >
            Hủy
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700"
          >
            Lưu
          </button>
        </div>
      </div>
    </div>
  );
}
