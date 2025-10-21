import {
  Avatar,
  AvatarGroup,
  Box,
  Chip,
  Stack,
  Typography,
  useTheme,
  IconButton,
  Tooltip,
} from "@mui/material";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import NotesOutlinedIcon from '@mui/icons-material/NotesOutlined';
import { tokens } from "../theme";

const AnswerCard = ({ event }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <Box
      bgcolor={colors.primary[300]}
      px={2}
      py={1}
      display="flex"
      justifyContent="space-between"
      alignItems="stretch"
      boxShadow="0 0 0 1px rgba(255,255,255,0.05)"
    >
      {/* LEFT COLUMN: RSVP + Notes icon */}
      <Box
        display="flex"
        flexDirection="row"
        alignItems="center"
        justifyContent="center"
        minWidth="64px"
        gap={1}
      >
        <Chip
          label={event.rsvp}
          size="medium"
          variant="outlined"
          color={event.rsvp === "Sim" ? "success" : "error"}
          onClick={() => {}}
        />
        <Tooltip title="Ver observações">
          <IconButton size="small">
            <NotesOutlinedIcon sx={{ fontSize: "20px", color: colors.grey[300] }} />
          </IconButton>
        </Tooltip>
      </Box>

      {/* CENTER COLUMN: Event details */}
      <Box flexGrow={1} mx={2} display="flex" flexDirection="column" justifyContent="center">
        {/* TOP: Type + Name */}
        <Box display="flex" alignItems="center" gap={1} mb={0.5} flexWrap="wrap">
          <Chip
            label={event.category}
            size="small"
            sx={{
              backgroundColor: event.color,
              color: colors.grey[100],
              fontWeight: 600,
              height: "20px",
            }}
          />
          <Typography
            variant="h5"
            fontWeight="bold"
            color={colors.grey[100]}
          >
            {event.title}
          </Typography>
        </Box>

        {/* BOTTOM: Date, location, and response status */}
        <Box display="flex" flexWrap="wrap" gap={1} alignItems="center">
          <Typography variant="body2" color={colors.grey[300]} fontSize="small">
            {event.dateRange}
          </Typography>
          <Typography variant="body2" color={colors.grey[300]} fontSize="small">
            {event.location}
          </Typography>
          {event.responses?.incomplete && (
            <WarningAmberIcon sx={{ color: colors.warning.main, fontSize: "16px" }} />
          )}
          {event.responses?.caloiros && (
            <Typography variant="body2" fontSize="small" color={event.responses?.incomplete ? colors.warning.main : colors.grey[300]}>
              {event.responses.caloiros} Caloiros
            </Typography>
          )}
          {event.responses?.veteranos && (
            <Typography variant="body2" fontSize="small" color={event.responses?.incomplete ? colors.warning.main : colors.grey[300]}>
            {event.responses.veteranos} Veteranos Ativos
            </Typography>
          )}
        </Box>
      </Box>

      {/* RIGHT COLUMN: Count + Avatars */}
      <Box display="flex" alignItems="center" gap={0.5} minWidth="110px" justifyContent="flex-end">
        <Typography variant="body2" color={colors.grey[300]}>
            {event.confirmed}
        </Typography>
        <AvatarGroup 
            max={3}
            sx={{
                "& .MuiAvatar-root": {
                width: 32,
                height: 32,
                fontSize: "0.75rem",
                },
            }}
        >
            {(event.participants).map((_, i) => (
            <Avatar
                key={i}
                src={event.participants[i]}
                sx={{
                    width: 32,
                    height: 32,
                    fontSize: "0.75rem",
                }}
            />
            ))}
        </AvatarGroup>
      </Box>
    </Box>
  );
};

export default AnswerCard;
