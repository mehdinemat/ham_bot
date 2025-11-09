import {
  Box,
  Grid,
  HStack,
  Icon,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useMemo } from "react";
import { PiPresentationChartLight } from "react-icons/pi";
import StatCard from "./StatCard";

function NudityStats({ bodyList, statsData, isLoading, title, isNudity }) {
  const groupedBody = useMemo(() => {
    const groups = [];

    for (let i = 0; i < bodyList.length; i += 3) {
      groups.push(bodyList.slice(i, i + 3));
    }

    return groups;
  }, [bodyList]);

  const groupTotals = useMemo(() => {
    return groupedBody.map((group) =>
      group.reduce((sum, item) => {
        return sum + statsData?.[item.label];
      }, 0)
    );
  }, [statsData, groupedBody]);

  const firstTotal = `(تعداد کل: ${groupTotals?.[0]})`;

  const percent = (num, base) => ((num / base) * 100 || 0).toFixed(1);

  return (
    <Box
      w="100%"
      as={VStack}
      align="start"
      spacing={8}
      p={6}
      borderRadius={"30px"}
      borderWidth="1px"
      borderColor="gray.200"
      bg="white"
      mb={6}
    >
      <HStack
        alignItems={"center"}
        mb={"20px"}
        justifyContent={"space-between"}
        w={"100%"}
      >
        <Text fontSize="15px" fontWeight="bold">
          {title} {isNudity ? firstTotal : ""}
        </Text>
        <Icon as={PiPresentationChartLight} fontSize={"35px"} />
      </HStack>

      <Grid
        w={"100%"}
        gap={6}
        templateColumns={{ base: "repeat(1, 1fr)", "2xl": "repeat(2, 1fr)" }}
      >
        {groupedBody.map((group, index) => {
          const total = groupTotals?.[index];

          return (
            <Box
              key={`body-group-${index}`}
              p={4}
              borderRadius="20px"
              borderWidth="1px"
              borderColor="gray.300"
              bg="gray.50"
              w="100%"
            >
              <SimpleGrid columns={[1, 2, 3]} spacing={5} w="100%">
                {group.map((item) => {
                  const value = statsData?.[item.label];
                  const percentOfGroup = percent(value, total);
                  const helpText = `٪${percentOfGroup} از کل بی حجاب و ناقص حجاب`;

                  return (
                    <StatCard
                      key={item.type}
                      label={item.label}
                      type={item.type}
                      value={value}
                      isLoadingChart={isLoading}
                      helpText={helpText}
                    />
                  );
                })}
              </SimpleGrid>
            </Box>
          );
        })}
      </Grid>
    </Box>
  );
}

export default NudityStats;
