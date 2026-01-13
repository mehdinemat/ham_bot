import { Input, Textarea } from "@chakra-ui/react";
import { useEffect, useState } from "react";

export const DebouncedInput = ({
  value: initialValue,
  onChange = () => {},
  debounce = 500,
  ...props
}) => {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  useEffect(() => {
    if (value === initialValue) return; // ⛔ prevent firing when parent updates value

    const timeout = setTimeout(() => onChange(value), debounce);
    return () => clearTimeout(timeout);
  }, [value]);

  return props?.Textarea ? (
    <Textarea
      color={"white"}
      {...props}
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  ) : (
    <Input
      _placeholder={{ color: "#ffffff", opacity: "1" }}
      {...props}
      value={value}
      color={"white"}
      onChange={(e) => setValue(e.target.value)}
    />
  );
};
