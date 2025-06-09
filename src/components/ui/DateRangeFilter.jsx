import React, { useState, useEffect } from "react";
import DatePicker from "react-multi-date-picker";
import DateObject from "react-date-object";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import { Box, HStack, IconButton, Tooltip } from "@chakra-ui/react";
import { IoPlay, IoStop } from "react-icons/io5";
import { IoIosPause } from "react-icons/io";

const DateRangeFilter = ({ onDateChange, fromDate, setFromDate, toDate, setToDate, weekAgo, today, stopRequest, setStopRequest }) => {
  // Define today and 7 days ago in Jalali


  // ✅ This gets real Gregorian ISO string like '2025-06-07'
  const getGregorianDate = (dateObject) => {
    if (!dateObject) return null;

    const gregorianDate = new DateObject(dateObject).convert("gregorian");
    const nativeDate = gregorianDate.toDate(); // JS Date
    return nativeDate.toISOString().slice(0, 10); // 'YYYY-MM-DD'
  };

  useEffect(() => {
    onDateChange({
      from: getGregorianDate(weekAgo),
      to: getGregorianDate(today),
    });
  }, []);

  const handleFromDateChange = (date) => {
    setFromDate(date);
    onDateChange({
      from: getGregorianDate(date),
      to: getGregorianDate(toDate),
    });
  };

  const handleToDateChange = (date) => {
    setToDate(date);
    onDateChange({
      from: getGregorianDate(fromDate),
      to: getGregorianDate(date),
    });
  };

  return (
    <HStack style={{ display: "flex", gap: "1rem", margin: "1rem 0" }} w={'100%'} alignItems={'start'} justifyContent={'space-between'}>
      <HStack>
        <Box height={'35px'}>
          از تاریخ:
          <DatePicker
            value={fromDate}
            onChange={handleFromDateChange}
            calendar={persian}
            locale={persian_fa}
            calendarPosition="bottom-right"
          />
        </Box>
        <Box height={'35px'}>
          تا تاریخ:
          <DatePicker
            value={toDate}
            onChange={handleToDateChange}
            calendar={persian}
            locale={persian_fa}
            calendarPosition="bottom-right"
          />
        </Box>
      </HStack>
      <HStack>
        <IconButton icon={stopRequest ? <IoPlay color="white" /> : <IoIosPause color="white" />} variant={'solid'} bgColor={'#0F172A'} onClick={e => setStopRequest(!stopRequest)} />
      </HStack>
    </HStack>
  );
};

export default DateRangeFilter;
