import {
  Box,
  Grid,
  GridItem,
  HStack,
  Icon,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useMemo } from "react";
import { PiPresentationChartLight } from "react-icons/pi";
import StatCard from "./StatCard";

function NudityStats({
  bodyList,
  statsData,
  isLoading,
  title,
  isNudity,
  humanFinallySms,
  total,
  partialHijab,
  withoutHijab,
}) {
  const groupedBody = useMemo(() => {
    const order = [];
    const map = new Map();

    bodyList.forEach((item) => {
      console.log(item);
      const key = item.group || "default";
      const label = item?.label;
      console.log(
        statsData &&
          Object?.keys(statsData)?.map((it) => statsData?.[it]?.[label]),
        label,
        statsData?.["hijab_nude_data"]?.["پوشیدگی دست آرنج"]
      );

      if (!map.has(key)) {
        map.set(key, []);
        order.push(key);
      }
      map.get(key).push({
        tt: item,
        t2:
          statsData &&
          Object?.keys(statsData)?.map((it) => statsData?.[it]?.[label]),
      });
    });

    return order.map((key) => map.get(key));
  }, [bodyList, statsData]);

  // const groupTotals = useMemo(() => {
  //   if (!statsData) return groupedBody.map(() => 0);

  //   return groupedBody.map((group) =>
  //     group.reduce((sum, item) => {
  //       const val = statsData?.[item.label] ?? 0;
  //       return sum + val;
  //     }, 0)
  //   );
  // }, [statsData, groupedBody]);

  const firstTotal = 0;

  const percent = (num, base) => {
    const result = (num / base) * 100;
    return !result ? 0 : result.toFixed(1);
  };

  // useEffect(() => {
  //   console.log(groupedBody);
  // }, [groupedBody]);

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
        mb={"10px"}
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
          // const total = groupTotals?.[index];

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
              <SimpleGrid columns={[1, 1, 1]} spacing={5} w="100%">
                {group.map((item) => {
                  console.log(item)
                  // const value = statsData?.[item.label] ?? 0;
                  // const percentOfGroup = percent(value, total || 0);
                  const percentOfGroup = 0;
                  const helpText = `٪${percentOfGroup} از کل بی حجاب و ناقص حجاب`;

                  return (
                    <VStack key={item?.tt?.type} w={"100%"}>
                      <StatCard
                        hasBgColor={false}
                        label={item?.tt?.label}
                        type={item?.tt?.type}
                        value={item?.t1?.[index]}
                        isLoadingChart={isLoading}
                        helpText={helpText}
                        percent={false}
                        titleSize={"25px"}
                      />
                      <Grid
                        templateColumns="repeat(4, 1fr)"
                        w={"100%"}
                        gap={"5px"}
                      >
                        {item?.t2?.map((it, inx) => (
                          <GridItem key={inx}>
                            <VStack
                              w={"100%"}
                              justifyContent={"space-between"}
                              alignItems={"center"}
                            >
                              <VStack
                                border={"1px"}
                                borderColor={"gray.300"}
                                w={"100%"}
                                borderRadius={"15px"}
                                p={"15px"}
                                h={"100%"}
                                bgColor={"white"}
                                _hover={{ transform: "scale(1.03)" }}
                              >
                                <Text fontWeight={"bold"} textAlign={"center"}>
                                  {inx == 0
                                    ? "تعداد کل در حالت بی حجاب"
                                    : inx == 1
                                    ? "تعداد کل در حالت حجاب ناقص"
                                    : inx == 2
                                    ? "تعداد کنترل انسانی"
                                    : "تعداد کنترل نهایی انسانی"}
                                  <Text fontSize={"20px"}>{it}</Text>
                                </Text>
                              </VStack>
                              <VStack
                                border={"1px"}
                                borderColor={"gray.300"}
                                borderRadius={"15px"}
                                w={"100%"}
                                p={"15px"}
                                bgColor={"white"}
                              >
                                <Text fontWeight={"bold"}>
                                  {inx == 0
                                    ? `از تعداد بی حجاب`
                                    : inx == 1
                                    ? `از تعداد حجاب ناقص`
                                    : inx == 2
                                    ? `از تعداد کل`
                                    : `از تعداد کنترل انسانی`}
                                </Text>
                                <Text fontWeight={"bold"} fontSize={"20px"}>
                                  {inx == 0
                                    ? withoutHijab
                                    : inx == 1
                                    ? partialHijab
                                    : inx == 2
                                    ? total
                                    : humanFinallySms}
                                </Text>
                              </VStack>
                              <VStack
                                gap={"0px"}
                                border={"1px"}
                                borderColor={"gray.300"}
                                w={"100%"}
                                borderRadius={"15px"}
                                p={"15px"}
                                h={"100%"}
                                bgColor={"white"}
                              >
                                <Text fontWeight={"bold"}>{`درصد از ${
                                  inx == 0
                                    ? `بی حجاب`
                                    : inx == 1
                                    ? `حجاب ناقص`
                                    : inx == 2
                                    ? ``
                                    : ``
                                }`}</Text>
                                <Text
                                  fontSize={"20px"}
                                  fontWeight={"bold"}
                                >{`${percent(
                                  it,
                                  inx == 0
                                    ? withoutHijab
                                    : inx == 1
                                    ? partialHijab
                                    : inx == 2
                                    ? total
                                    : humanFinallySms
                                )}%`}</Text>
                              </VStack>
                            </VStack>
                          </GridItem>
                        ))}
                      </Grid>
                    </VStack>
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
