import { Radio, RadioGroup, Wrap } from "@chakra-ui/react";

function LabelRadioGroup({ value, onchange, groupData }) {
  return (
    <RadioGroup colorScheme={"blue"} value={value} onChange={onchange}>
      <Wrap spacingX={4}>
        {groupData?.map((item) => (
          <Radio
            p={"0.5"}
            size={"sm"}
            key={item?.value}
            value={item?.label}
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
