import { useState } from "react";
import { MultiSelect } from "./components";
import type { Option } from "./components/multi-select/types.ts";

function App() {
  const [options, setOptions] = useState<Option[]>([]);

  return (
    <div style={{ width: "320px" }}>
      <MultiSelect
        options={options}
        onChange={(value) => setOptions([...options, { label: value, value }])}
      />
    </div>
  );
}

export default App;
