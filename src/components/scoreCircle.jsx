import { Box, Flex, Tooltip } from "@chakra-ui/react";

const ScoreCircles = ({ score }) => {
  let filledCount = 0;
  let fillColor = "white";

  // Determine the number of circles to fill and their color based on the score.
  if (score* 100 >= 81) {
    filledCount = 6;
    fillColor = "green.500";
  } else if (score* 100 >= 77) {
    filledCount = 5;
    fillColor = "green.500";
  } else if (score* 100 >= 74) {
    filledCount = 4;
    fillColor = "green.500";
  } else if (score* 100 >= 71) {
    filledCount = 3;
    fillColor = "green.400";
  } else if (score* 100 >= 68) {
    filledCount = 2;
    fillColor = "yellow.500";
  } else if (score*  100< 68  ) {
    filledCount = 1;
    fillColor = "red.500";
  }
  return (
    <Flex dir="ltr">
      {Array.from({ length: 6 }).map((_, index) => {
        // If the circle is not filled, assign a gray color instead of white.
        const bg = index < filledCount ? fillColor : "gray.300";
        return (
          <Tooltip label={score}>
          <Box
            key={index}
            w="10px"
            h="10px"
            m="2px"
            borderRadius="full"
            bg={bg}
          />
          </Tooltip>
        );
      })}
    </Flex>
  );
};

export default ScoreCircles;
