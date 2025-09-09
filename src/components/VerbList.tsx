import React, { useState } from "react";
import { Verb } from "../types";
import EditModal from "./VerbEdit";
import Swal from "sweetalert2";

type Props = {
  verbs: Verb[];
  onDelete: (id: number) => void;
  onUpdate: (id: number, englishMean: string, vietnameseMean: string) => void;
};

export default function VerbList({ verbs, onDelete, onUpdate }: Props) {
  const [editVerb, setEditVerb] = useState<Verb | null>(null);

  const handleDelete = (id: number) => {
    Swal.fire({
      title: "Bạn có chắc chắn?",
      text: "Hành động này sẽ xóa từ khỏi danh sách!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Xóa",
      cancelButtonText: "Hủy",
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
    }).then((result) => {
      if (result.isConfirmed) {
        onDelete(id);
        Swal.fire("Đã xóa!", "Động từ đã được xóa.", "success");
      }
    });
  };

  return (
    <section className="bg-white rounded-lg shadow-md p-5">
      <h2 className="text-green-700 font-semibold text-lg mb-4">
        Danh sách động từ
      </h2>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-3 border">Từ tiếng Anh</th>
            <th className="p-3 border">Nghĩa tiếng Việt</th>
            <th className="p-3 border">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {verbs.map((v) => (
            <tr key={v.id} className="hover:bg-gray-50">
              <td className="p-3 border">{v.englishMean}</td>
              <td className="p-3 border">{v.vietnameseMean}</td>
              <td className="p-3 border space-x-2">
                <button
                  onClick={() => setEditVerb(v)}
                  className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                >
                  Sửa
                </button>
                <button
                  onClick={() => handleDelete(v.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editVerb && (
        <EditModal
          verb={editVerb}
          verbs={verbs}
          onCancel={() => setEditVerb(null)}
          onSave={(englishMean, vietnameseMean) => {
            onUpdate(editVerb.id, englishMean, vietnameseMean);
            setEditVerb(null);
          }}
        />
      )}
    </section>
  );
}
