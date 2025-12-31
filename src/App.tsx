import { useCallback, useMemo, useState } from "react";
import { MultiSelect } from "./components";
import type { Option } from "./components/multi-select/types";

function App() {
  const [options, setOptions] = useState<Option[]>([]);
  const [selectedSet, setSelectedSet] = useState<Set<string>>(() => new Set());

  const selectedValues = useMemo(() => Array.from(selectedSet), [selectedSet]);

  const handleAddOption = useCallback((value: string) => {
    setOptions((prev) => {
      const exists = prev.some(
        (o) => o.value.toLowerCase() === value.toLowerCase()
      );
      if (exists) return prev;

      return [...prev, { label: value, value }];
    });
  }, []);

  const handleToggleOption = useCallback((value: string) => {
    setSelectedSet((prev) => {
      const next = new Set(prev);

      if (next.has(value)) {
        next.delete(value);
      } else {
        next.add(value);
      }

      return next;
    });
  }, []);

  return (
    <div style={{ width: 320 }}>
      <MultiSelect
        options={options}
        selectedValues={selectedValues}
        onAddOption={handleAddOption}
        onToggleOption={handleToggleOption}
      />
    </div>
  );
}

export default App;
