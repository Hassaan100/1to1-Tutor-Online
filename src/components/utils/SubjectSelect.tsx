"use client";
import Select, { type SingleValue, type ActionMeta } from "react-select";

interface OptionType {
  value: string;
  label: string;
}

interface Props {
  variant?: boolean;
  value: string;
  onChange: (value: string) => void;
}

const options: OptionType[] = [
  { value: "", label: "Select Subject" },
  { value: "english", label: "English" },
  { value: "general-science", label: "General Science" },
  { value: "mathematics", label: "Mathematics" },
  { value: "physics", label: "Physics" },
  { value: "chemistry", label: "Chemistry" },
  { value: "Biology", label: "Biology" },
];

const SubjectSelect = ({ variant, value, onChange }: Props) => {
  const handleChange = (
    option: SingleValue<OptionType>,
    _actionMeta: ActionMeta<OptionType>
  ) => {
    onChange(option?.value || "");
  };

  const customStyles = {
    control: (base: any, state: any) => ({
      ...base,
      border: variant
        ? state.isFocused
          ? "1px solid var(--clr-theme-secondary, #07B79A)"
          : "1px solid rgba(30, 30, 30, 0.1)"
        : "none",
      borderBottom: variant
        ? state.isFocused
          ? "1px solid var(--clr-theme-secondary, #07B79A)"
          : "1px solid rgba(30, 30, 30, 0.1)"
        : state.isFocused
        ? "1px solid var(--clr-theme-secondary, #07B79A)"
        : "1px solid #04001724",
      borderRadius: variant ? 6 : 0,
      padding: variant ? "0 16px" : "0 30px",
      boxShadow: "none",
      height: variant ? "40px" : "90px",
      cursor: "pointer",
      "&:hover": {
        borderBottomColor: "var(--clr-theme-secondary, #07B79A)",
      },
    }),
    indicatorSeparator: () => ({ display: "none" }),
    dropdownIndicator: (base: any, state: any) => ({
      ...base,
      color: state.isFocused
        ? "var(--clr-theme-secondary, #07B79A)"
        : "rgba(4, 0, 23, 0.6)",
      "&:hover": {
        color: "var(--clr-theme-secondary, #07B79A)",
      },
      transition: "color 0.2s ease",
    }),
    option: (base: any, state: any) => ({
      ...base,
      backgroundColor: state.isSelected
        ? "var(--clr-theme-secondary, #07B79A)"
        : state.isFocused
        ? "rgba(7, 183, 154, 0.12)"
        : "transparent",
      color: state.isSelected
        ? "#ffffff"
        : state.isFocused
        ? "var(--clr-theme-secondary, #07B79A)"
        : "rgba(4, 0, 23, 0.8)",
      cursor: "pointer",
      fontWeight: state.isSelected ? 500 : 400,
      ":active": {
        ...base[":active"],
        backgroundColor: state.isSelected
          ? "var(--clr-theme-secondary, #07B79A)"
          : "rgba(7, 183, 154, 0.2)",
      },
    }),
    singleValue: (base: any) => ({
      ...base,
      color: "rgba(4, 0, 23, 0.8)",
    }),
    placeholder: (base: any) => ({
      ...base,
      color: "rgba(4, 0, 23, 0.6)",
    }),
    menu: (base: any) => ({
      ...base,
      zIndex: 9999,
      borderRadius: 8,
      overflow: "hidden",
      boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
      border: "1px solid rgba(7, 183, 154, 0.2)",
    }),
  };

  const selectedOption =
    options.find((option) => option.value === value) || null;

  return (
    <Select
      options={options}
      value={selectedOption}
      onChange={handleChange}
      styles={customStyles}
      theme={(theme) => ({
        ...theme,
        colors: {
          ...theme.colors,
          primary: "#07B79A",
          primary25: "rgba(7, 183, 154, 0.12)",
          primary50: "rgba(7, 183, 154, 0.2)",
          primary75: "rgba(7, 183, 154, 0.75)",
        },
      })}
      classNamePrefix="react-select"
      isSearchable={false}
    />
  );
};

export default SubjectSelect;
