import { useState } from "react";
import { MultiSelect } from "./components";
import type { Option } from "./components/multi-select/types.ts";

function App() {
  const [options, setOptions] = useState<Option[]>([]);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  return (
    <div style={{ width: "320px" }}>
      <MultiSelect
        options={options}
        onChange={(value) => setOptions([...options, { label: value, value }])}
        onOptionsClick={(value) =>
          setSelectedOptions([...selectedOptions, value])
        }
        selectedOptions={selectedOptions}
      />
    </div>
  );
}

export default App;
