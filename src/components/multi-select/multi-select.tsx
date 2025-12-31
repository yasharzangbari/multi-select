import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FaAngleDown, FaCheck } from "react-icons/fa";
import classNames from "classnames";
import styles from "./multi-select.module.scss";

export interface Option {
  label: string;
  value: string;
}

interface MultiSelectProps {
  options: Option[];
  selectedValues: string[];
  placeholder?: string;
  onAddOption: (value: string) => void;
  onToggleOption: (value: string) => void;
}

export function MultiSelect({
  options,
  selectedValues,
  placeholder = "Select...",
  onAddOption,
  onToggleOption,
}: MultiSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const selectedSet = useMemo(() => new Set(selectedValues), [selectedValues]);

  const filteredOptions = useMemo(() => {
    if (!inputValue.trim()) return options;

    const query = inputValue.toLowerCase();
    return options.filter((o) => o.label.toLowerCase().includes(query));
  }, [options, inputValue]);

  const closeDropdown = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        closeDropdown();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [closeDropdown]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Escape") {
        closeDropdown();
        return;
      }

      if (e.key !== "Enter") return;

      const value = inputValue.trim();
      if (!value) return;

      const exists = options.some(
        (o) => o.value.toLowerCase() === value.toLowerCase()
      );

      if (!exists) {
        onAddOption(value);
      }

      setInputValue("");
      e.preventDefault();
    },
    [inputValue, options, onAddOption, closeDropdown]
  );

  const openDropdown = () => {
    setIsOpen(true);
    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  };

  return (
    <div ref={containerRef} className={styles.wrapper}>
      <div
        className={styles.control}
        onClick={openDropdown}
        role="button"
        tabIndex={0}
      >
        <input
          ref={inputRef}
          value={inputValue}
          placeholder={placeholder}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
        />

        <FaAngleDown
          className={classNames(styles.arrow, {
            [styles.arrowUp]: isOpen,
          })}
        />
      </div>

      {isOpen && (
        <ul className={styles.dropdown} role="listbox">
          {filteredOptions.length === 0 && (
            <li className={styles.empty}>Press Enter to add</li>
          )}

          {filteredOptions.map((option) => {
            const isSelected = selectedSet.has(option.value);

            return (
              <li
                key={option.value}
                className={classNames(styles.option, {
                  [styles.selected]: isSelected,
                })}
                onClick={() => onToggleOption(option.value)}
                role="option"
                aria-selected={isSelected}
              >
                <span>{option.label}</span>

                {isSelected && <FaCheck className={styles.check} />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
