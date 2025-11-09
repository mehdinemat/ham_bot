import {
  Box,
  Icon,
  Image,
  Spinner,
  Stat,
  StatHelpText,
  StatLabel,
  StatNumber,
} from "@chakra-ui/react";
import {
  FaUsers,
  FaMale,
  FaFemale,
  FaUserShield,
  FaUserTimes,
  FaUserAltSlash,
} from "react-icons/fa";
import {
  Shoulder1,
  Shoulder2,
  Shoulder3,
  Belly1,
  Belly2,
  Belly3,
  Leg1,
  Leg2,
  Leg3,
  Neck1,
  Neck2,
  Neck3,
} from "../../assets/icons/local-icons";
import { IoHandRightOutline } from "react-icons/io5";

const config = {
  total: { icon: FaUsers, color: "blue.500" },
  men: { icon: FaMale, color: "cyan.500" },
  women: { icon: FaFemale, color: "pink.400" },
  hijab: { icon: FaUserShield, color: "green.500" },
  noHijab: { icon: FaUserTimes, color: "red.500" },
  partial: { icon: FaUserAltSlash, color: "orange.400" },

  upperBodyNudity: { icon: Shoulder1, color: "purple.500" },
  upperBodyCoverage: { icon: Shoulder2, color: "teal.500" },
  upperBodyHidden: { icon: Shoulder3, color: "blue.500" },

  midBodyNudity: { icon: Belly1, color: "yellow.500" },
  midBodyCoverage: { icon: Belly2, color: "cyan.500" },
  midBodyHidden: { icon: Belly3, color: "pink.500" },

  lowerBodyNudity: { icon: Leg1, color: "gray.500" },
  lowerBodyCoverage: { icon: Leg2, color: "green.500" },
  lowerBodyHidden: { icon: Leg3, color: "red.500" },

  chestNudity: { icon: Neck1, color: "purple.500" },
  chestPartial: { icon: Neck2, color: "teal.500" },
  chestCoverage: { icon: Neck3, color: "blue.500" },

  handNudity: { icon: IoHandRightOutline, color: "red.500" },
  handPartial: { icon: IoHandRightOutline, color: "orange.500" },
  handCoverage: { icon: IoHandRightOutline, color: "green.500" },

  legNudity: { icon: Leg1, color: "gray.500" },
  legPartial: { icon: Leg2, color: "green.500" },
  legCoverage: { icon: Leg3, color: "red.500" },

  bellyNudity: { icon: Belly1, color: "yellow.500" },
  bellyPartial: { icon: Belly2, color: "cyan.500" },
  bellyCoverage: { icon: Belly3, color: "pink.500" },
};

function StatCard({
  label,
  value,
  helpText,
  type = "total",
  up_stream_per_minutes,
  isLoadingChart,
}) {
  const { icon, color } = config[type] || config.total;

  const isString = typeof icon === "string";

  return (
    <Box
      p={5}
      borderRadius="30px"
      border={"1px"}
      borderColor={`${color.replace(".500", ".200")?.replace(".400", ".200")}`}
      bg={`${color.replace(".500", ".50")?.replace(".400", ".50")}`}
      textAlign="center"
      alignItems={"center"}
      minH="160px"
      display="flex"
      flexDirection="column"
      justifyContent="center"
      backdropFilter="blur(132px)"
      shadow={"md"}
      _hover={{
        shadow: "xl",
        transform: "scale(1.03)",
        transition: "all 0.2s ease-in-out",
      }}
    >
      {isString ? (
        <Image src={icon} alt={label} w={10} h={10} mb={2} />
      ) : (
        <Icon as={icon} w={6} h={6} mb={2} color={color} />
      )}

      <Stat>
        <StatLabel fontWeight="bold" fontSize="lg" color={color}>
          {label}
        </StatLabel>

        {up_stream_per_minutes != undefined ? (
          <StatNumber fontSize="4xl" color="gray.900">
            {up_stream_per_minutes != 0
              ? (value / up_stream_per_minutes).toFixed(2)
              : 0}
          </StatNumber>
        ) : (
          <StatNumber fontSize="4xl" color="gray.900">
            {isLoadingChart ? <Spinner /> : value?.toLocaleString()}
          </StatNumber>
        )}

        {helpText && (
          <StatHelpText
            fontSize="sm"
            color="gray.500"
            fontWeight={"bold"}
            mt={1}
          >
            {helpText}
          </StatHelpText>
        )}
      </Stat>
    </Box>
  );
}

export default StatCard;
