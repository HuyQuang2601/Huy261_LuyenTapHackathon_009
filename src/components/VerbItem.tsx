import { Verb } from "../types";

interface VerbItemProps {
  verb: Verb;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

function VerbItem({ verb, onToggle, onDelete }: VerbItemProps) {
  return (
    <div>
        <div className="flex justify-between items-center bg-red-400 px-3 py-2 rounded mb-2">
      <span className={verb.completed ? "line-through text-gray-500" : ""}>
        {verb.englishMean} - {verb.VietnameseMean}
      </span>
        <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={verb.completed}
            onChange={() => onToggle(verb.id)}
            className="cursor-pointer"
        />
        <button
          onClick={() => onDelete(verb.id)}
          className="text-red-600 font-bold"
        >
        </button> 
        </div>
        </div>
    </div>
  );
}

export default VerbItem;