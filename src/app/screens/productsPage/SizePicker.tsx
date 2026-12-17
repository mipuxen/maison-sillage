import { Stack } from "@mui/material";
import { SIZES } from "../../../lib/data/products";

interface SizePickerProps {
  value: string | null;
  onChange: (size: string) => void;
}

// O'lcham tanlash tugmalari / size buttons (EU)
export default function SizePicker({ value, onChange }: SizePickerProps) {
  return (
    <Stack className="size-grid" role="radiogroup" aria-label="Size">
      {SIZES.map((s) => (
        <button
          key={s}
          type="button"
          role="radio"
          aria-checked={value === s}
          className={value === s ? "size-btn active" : "size-btn"}
          onClick={() => onChange(s)}
        >
          {s}
        </button>
      ))}
    </Stack>
  );
}
