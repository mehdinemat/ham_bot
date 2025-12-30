import {
  Badge,
  Card,
  HStack,
  IconButton,
  Text,
  Tooltip,
  useColorModeValue,
  VStack,
} from "@chakra-ui/react";
import { FaChartLine } from "react-icons/fa6";

const GrowthCard = ({
  title,
  before,
  last,
  percent,
  onOpenRelativePercent,
  onOpenRelative,
  number,
  setFilters,
}) => {
  const isPositive = parseFloat(percent) > 0;
  const badgeColor = !isPositive ? "red" : "green";
  const bg = useColorModeValue("gray.50", "gray.700");

  return (
    <Card
      variant="outline"
      p={5}
      bg={bg}
      borderRadius="30px"
      shadow="md"
      border={"1px"}
      borderColor={"gray.300"}
      _hover={{ shadow: "lg" }}
    >
      <VStack align="start" spacing={4}>
        <HStack w="100%" justifyContent="space-between">
          <Text fontWeight="bold" fontSize="md" textAlign={"start"}>
            {title}
          </Text>
          <HStack justifyContent={"end"}>
            <Tooltip label="نسبت تعداد بی حجاب به تعداد با حجاب و تعداد حجاب ناقص">
              <IconButton
                colorScheme="teal"
                variant={"outline"}
                borderRadius={"12px"}
                icon={<FaChartLine />}
                onClick={() => {
                  setFilters({ histogram_number: number });
                  onOpenRelative();
                }}
                shadow={"md"}
              />
            </Tooltip>
            <Tooltip label="نسبت درصد بی حجاب به درصد با حجاب و درصد حجاب ناقص">
              <IconButton
                colorScheme="teal"
                variant={"outline"}
                borderRadius={"12px"}
                icon={<FaChartLine />}
                onClick={() => {
                  setFilters({ histogram_number: number });
                  onOpenRelativePercent();
                }}
                shadow={"md"}
              />
            </Tooltip>
          </HStack>
        </HStack>

        <HStack w="100%" justifyContent="space-between">
          <Text color="gray.600">قبل</Text>
          <Text fontWeight="medium">
            {before ? before?.toLocaleString() : ""}
          </Text>
        </HStack>

        <HStack w="100%" justifyContent="space-between">
          <Text color="gray.600">فعلی</Text>
          <Text fontWeight="medium">{last ? last?.toLocaleString() : ""}</Text>
        </HStack>

        <HStack w="100%" justifyContent="space-between">
          <Text color="gray.600">درصد تغییر</Text>
          <Badge
            colorScheme={badgeColor}
            fontSize="md"
            borderRadius="8px"
            px={2}
            shadow={"sm"}
          >
            {percent ? percent?.toFixed(2) : 0}٪
          </Badge>
        </HStack>
      </VStack>
    </Card>
  );
};

export default GrowthCard;
