import { useState } from "react";
import { MultiSelect } from "./components";
import type { Option } from "./components/multi-select/types.ts";

function App() {
  const [value, setValue] = useState<Option[]>([]);
  return (
    <>
      <MultiSelect value={value} onChange={setValue} />
    </>
  );
}

export default App;
