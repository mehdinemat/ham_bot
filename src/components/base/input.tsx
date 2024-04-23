import { Input, Textarea } from "@chakra-ui/react"
import { useEffect, useState } from "react"

export const DebouncedInput = ({ value: initialValue, onChange = () => { }, debounce = 500, ...props }) => {
  const [value, setValue] = useState(initialValue)

  useEffect(() => {
    setValue(initialValue)
  }, [initialValue])

  useEffect(() => {
    const timeout = setTimeout(() => onChange(value), debounce)
    return () => clearTimeout(timeout)
  }, [value])

  return props?.Textarea ? <Textarea {...props} value={value} onChange={(e) => setValue(e.target.value)} /> : <Input {...props} value={value} onChange={(e) => setValue(e.target.value)} />
}