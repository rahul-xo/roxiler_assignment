import { Star } from "lucide-react";

type StarRatingProps = {
  value: number | null;
  onChange?: (value: number) => void;
};

function StarRating({ value, onChange }: StarRatingProps) {
  const filled = value ?? 0;

  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          disabled={!onChange}
          onClick={() => onChange && onChange(n)}
          className={onChange ? "cursor-pointer" : "cursor-default"}
        >
          <Star
            size={18}
            className={
              n <= filled ? "fill-yellow-400 text-yellow-400" : "fill-none text-gray-300"
            }
          />
        </button>
      ))}
    </div>
  );
}

export default StarRating;
