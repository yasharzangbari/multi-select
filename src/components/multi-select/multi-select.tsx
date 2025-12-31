import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./multi-select.module.scss";
import type { Option } from "./types.ts";
import { FaAngleDown, FaCheck } from "react-icons/fa";
import classNames from "classnames";

interface MultiSelectProps {
  options?: Option[];
  onChange: (value: string) => void;
  onOptionsClick: (value: string) => void;
  placeholder?: string;
  selectedOptions?: string[];
}

export function MultiSelect({
  onChange,
  onOptionsClick,
  selectedOptions,
  options,
  placeholder = "Select...",
}: MultiSelectProps) {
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

  const filteredOptions = useMemo(() => {
    return (
      options?.filter((option) =>
        option.label.toLowerCase().includes(inputValue?.toLowerCase() ?? "")
      ) || options
    );
  }, [options, inputValue]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const isDuplicate = options?.some(
        (option) => option.value.toLowerCase() === inputValue.toLowerCase()
      );
      if (isDuplicate) {
        return;
      }
      onChange(inputValue);
      setInputValue("");
      e.preventDefault();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  return (
    <div ref={containerRef} className={styles.wrapper}>
      <div className={styles.control} onClick={() => setIsOpen(true)}>
        <input
          value={inputValue}
          placeholder={placeholder}
          onChange={handleChange}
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
            <li
              className={styles.option}
              key={option.value}
              onClick={() => onOptionsClick(option.value)}
            >
              {option.label}

              {selectedOptions?.some(
                (selected) => selected === option.value
              ) && <FaCheck className={styles.check} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
