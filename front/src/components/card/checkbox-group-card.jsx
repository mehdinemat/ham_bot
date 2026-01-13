import {
  Box,
  Checkbox,
  CheckboxGroup,
  Radio,
  RadioGroup,
  Text,
  VStack,
  Wrap,
} from "@chakra-ui/react";

const classifiersCharge = {
  "nudity.lower_leg": "nudity(انصاریفرد)پایین تنه",
  "nudity.upper_body": "nudity(انصاریفرد)بالا تنه",
  "nudity.lower_body": "nudity(انصاریفرد)میان تنه",
  "rokn_abadi_classifier.belly": "classifire(رکن آبادی)شکم",
  "rokn_abadi_classifier.hand": "classifire(رکن آبادی)دست",
  "rokn_abadi_classifier.arm": "classifire(رکن آبادی)دست بازو",
  "rokn_abadi_classifier.leg": "classifire(رکن آبادی)پا",
  "rokn_abadi_classifier.thigh": "classifire(رکن آبادی)ران",
  "rokn_abadi_classifier.chest": "classifire(رکن آبادی)سینه",
  "rokn_abadi_classifier.sangshoor_thigh": "classifire(رکن آبادی)سنگشور ران",
  "rokn_abadi_classifier.sangshoor_shin": "classifire(رکن آبادی)سنگشور ساق",
  send_sms_1: "شارژ شده ها",
  send_sms_2: "شارژ شده ها",
};

function CheckboxGroupCard({
  cardTitle,
  filters,
  setFilters,
  groupData,
  checkboxValue,
  title,
  widthBox = "100%",
}) {
  return (
    <Box
      bg={"transparent"}
      p={4}
      borderWidth="1px"
      borderColor={"blue.800"}
      borderRadius="lg"
      boxShadow="md"
      minW={widthBox}
      flex="1"
      transition="all 0.2s"
      _hover={{ boxShadow: "lg" }}
      h={"100%"}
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
      {title !== "label_review_model_name" ? (
        <CheckboxGroup
          colorScheme={"blue"}
          value={filters?.[checkboxValue]}
          onChange={(value) => {
            setFilters({
              [checkboxValue]: value,
            });
          }}
        >
          {title === "classifier" || title === "nudities" ? (
            <VStack minW={"320px"} alignItems={"start"}>
              {groupData?.map((parentItem, index) => (
                <Wrap
                  key={index}
                  spacingX={2}
                  w={"100%"}
                  pb={index !== groupData.length - 1 ? 2 : 0}
                  borderBottomWidth={index !== groupData.length - 1 ? "1px" : 0}
                  borderColor={"blue.900"}
                >
                  {parentItem.map((item) => (
                    <Checkbox
                      p={"0.5"}
                      size={"sm"}
                      key={item}
                      value={
                        item == "شکم عریان"
                          ? "شکم عریان کامل"
                          : item == "ران عریان"
                          ? "ران عریان کامل"
                          : item
                      }
                      colorScheme="blue"
                    >
                      {item}
                    </Checkbox>
                  ))}
                </Wrap>
              ))}
            </VStack>
          ) : (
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
          )}
        </CheckboxGroup>
      ) : (
        <RadioGroup
          colorScheme={"blue"}
          value={filters?.[checkboxValue]}
          onChange={(value) => {
            setFilters({
              [checkboxValue]: value,
            });
          }}
        >
          <Wrap spacingX={4}>
            <Radio value="" p={"0.5"} size={"sm"} colorScheme="blue">
              همه
            </Radio>
            {groupData?.map((item) => (
              <Radio
                p={"0.5"}
                size={"sm"}
                key={item}
                value={item}
                colorScheme="blue"
              >
                {classifiersCharge?.[item]}
              </Radio>
            ))}
          </Wrap>
        </RadioGroup>
      )}
    </Box>
  );
}

export default CheckboxGroupCard;
