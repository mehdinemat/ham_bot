import {
  Box,
  Grid,
  HStack,
  Icon,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useEffect, useMemo } from "react";
import { PiPresentationChartLight } from "react-icons/pi";
import StatCard from "./StatCard";

function NudityStats2({ bodyList, statsData, isLoading, title, isNudity  , percentLabel=true}) {
  const groupedBody = useMemo(() => {
    const order = [];
    const map = new Map();

    bodyList.forEach((item) => {
      const key = item.group || "default";

      if (!map.has(key)) {
        map.set(key, []);
        order.push(key);
      }
      map.get(key).push(item);
    });

    return order.map((key) => map.get(key));
  }, [bodyList]);

  const groupTotals = useMemo(() => {
    if (!statsData) return groupedBody.map(() => 0);

    return groupedBody.map((group) =>
      group.reduce((sum, item) => {
        const val = statsData?.[item.label] ?? 0;
        return sum + val;
      }, 0)
    );
  }, [statsData, groupedBody]);

  const firstTotal = `(تعداد کل: ${groupTotals?.[0]})`;

  const percent = (num, base) => {
    const result = (num / base) * 100;
    return !result ? 0 : result.toFixed(1);
  };

  useEffect(() => {
    console.log(groupedBody , statsData);
  }, [groupedBody]);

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
        templateColumns={{ base: "repeat(1, 1fr)", "2xl": "repeat(1, 1fr)" }}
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
              <SimpleGrid columns={[1, 2, 4]} spacing={5} w="100%">
                {group.map((item) => {
                  const value = statsData?.[item.label] ?? 0;
                  const percentOfGroup = percent(value, total || 0);
                  const helpText = `٪${percentOfGroup} از کل بی حجاب و ناقص حجاب`;

                  return (
                    <StatCard
                      key={item.type}
                      label={item.label}
                      type={item.type}
                      value={value}
                      isLoadingChart={isLoading}
                      helpText={helpText}
                      percent={percentLabel}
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

export default NudityStats2;
