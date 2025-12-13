type SliderProps = {
  min: number;
  max: number;
  value: [number, number];
  onChange: (value: [number, number]) => void;
};

const Slider = ({ min, max, value, onChange }: SliderProps) => {
  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMin = Number(e.target.value);
    if (newMin <= value[1]) {
      onChange([newMin, value[1]]);
    }
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMax = Number(e.target.value);
    if (newMax >= value[0]) {
      onChange([value[0], newMax]);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-sm font-medium">
        <span>${value[0].toFixed(0)}</span>
        <span>${value[1].toFixed(0)}</span>
      </div>

      <div className="space-y-2">
        <input
          type="range"
          min={min}
          max={max}
          value={value[0]}
          onChange={handleMinChange}
          className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-pink-400"
        />
        <input
          type="range"
          min={min}
          max={max}
          value={value[1]}
          onChange={handleMaxChange}
          className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-pink-400"
        />
      </div>

      <div className="flex gap-2 text-xs text-gray-600">
        <span>Min: ${min}</span>
        <span className="ml-auto">Max: ${max}</span>
      </div>
    </div>
  );
};

export default Slider;
