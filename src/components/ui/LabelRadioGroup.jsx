import { Radio, RadioGroup, Wrap } from "@chakra-ui/react";

function LabelRadioGroup({ value, onChange, groupData }) {
  return (
    <RadioGroup colorScheme={"blue"} value={value} onChange={(value) => onChange(value)}>
      <Wrap spacingX={4}>
        {groupData?.map((item) => (
          <Radio
            p={"0.5"}
            key={item?.value}
            value={item?.value}
            colorScheme="blue"
          >
            {item?.label}
          </Radio>
        ))}
      </Wrap>
    </RadioGroup>
  );
}

export default LabelRadioGroup;
