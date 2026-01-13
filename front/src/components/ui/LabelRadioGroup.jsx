import { Radio, RadioGroup, Text, Wrap } from "@chakra-ui/react";

function LabelRadioGroup({ value, onChange, groupData, edit_status = true }) {
  return (
    <RadioGroup
      colorScheme={"blue"}
      value={value}
      isDisabled={!edit_status}
      onChange={(value) => onChange(value)}
    >
      <Wrap spacingX={4}>
        {groupData?.map((item) => (
          <Radio
            p={"0.5"}
            key={item?.value}
            value={item?.value}
            colorScheme="blue"
          >
            <Text fontSize={"10px"}>{item?.label}</Text>
          </Radio>
        ))}
      </Wrap>
    </RadioGroup>
  );
}

export default LabelRadioGroup;
