import { Box, Checkbox, CheckboxGroup, Text, Wrap } from "@chakra-ui/react";

function CheckboxGroupCard({
  cardTitle,
  filters,
  setFilters,
  groupData,
  checkboxValue
}) {
  return (
    <Box
      bg={"transparent"}
      p={4}
      borderWidth="1px"
      borderColor={"blue.800"}
      borderRadius="lg"
      boxShadow="md"
      minW="100%"
      flex="1"
      transition="all 0.2s"
      _hover={{ boxShadow: "lg" }}
    >
      <Text
        mb={"10px"}
        pb={2}
        textAlign="center"
        fontSize={"lg"}
        borderBottom={"1px solid"}
        borderBottomColor={"blue.900"}
      >
        {cardTitle}
      </Text>
        <CheckboxGroup
          colorScheme={"blue"}
          value={filters?.[checkboxValue]}
          onChange={(value) =>
            setFilters({
              [checkboxValue]: value,
            })
          }
        >
          <Wrap spacingX={4}>
            {groupData?.map((item) => (
              <Checkbox
                p={"0.5"}
                size={"sm"}
                key={item}
                value={item}
                colorScheme="blue"
              >
                {item}
              </Checkbox>
            ))}
          </Wrap>
        </CheckboxGroup>
    </Box>
  );
}

export default CheckboxGroupCard;
