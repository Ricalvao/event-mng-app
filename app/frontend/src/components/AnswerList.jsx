import { Box, Typography, Stack, useTheme } from "@mui/material";
import { tokens } from "../theme";
import AnswerCard from "./AnswerCard";

const AnswerList = ({ events }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <Box backgroundColor={colors.primary[400]} py={2} borderRadius="3px">
      <Typography pl={2} variant="h3" mb={1.5} color={colors.grey[100]}>
        Respostas ({events.length}/6)
      </Typography>

      <Box
        height="45vh"
        overflow="auto"
      >
        <Stack spacing={2}>
          {events.map((event, i) => (
            <AnswerCard key={i} event={event} />
          ))}
        </Stack>
      </Box>
    </Box>
  );
};

export default AnswerList;
