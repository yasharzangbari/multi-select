import { useEffect, useRef, useState } from "react";
import styles from "./multi-select.module.scss";
import type { Option } from "./types.ts";
import { FaAngleDown } from "react-icons/fa";
import classNames from "classnames";

type Props = {
  options?: Option[];
  value: Option[];
  onChange: (value: Option[]) => void;
  placeholder?: string;
};

export function MultiSelect({
  options,
  value,
  onChange,
  placeholder = "Select...",
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const filteredOptions = options?.filter(
    (option) =>
      option.label.toLowerCase().includes(inputValue.toLowerCase()) &&
      !value.some((v) => v.value === option.value)
  );

  const addOption = (option: Option) => {
    onChange([...value, option]);
    setInputValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && inputValue.trim()) {
      addOption({
        label: inputValue.trim(),
        value: inputValue.trim().toLowerCase(),
      });
      e.preventDefault();
    }
  };

  return (
    <div ref={containerRef} className={styles.wrapper}>
      <div className={styles.control} onClick={() => setIsOpen(true)}>
        <input
          value={inputValue}
          placeholder={placeholder}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <FaAngleDown
          className={classNames(styles.arrow, { [styles.arrowUp]: isOpen })}
        />
      </div>

      {isOpen && (
        <ul className={styles.dropdown}>
          {filteredOptions?.length === 0 && (
            <li className={styles.empty}>Press Enter to add</li>
          )}

          {filteredOptions?.map((option) => (
            <li key={option.value} onClick={() => addOption(option)}>
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
