import {
  Avatar,
  Box,
  Chip,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import { tokens } from "../theme";

const profileImg = "/assets/carlitos.png";

const UserCard = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <Box
      display="flex"
      alignItems="center"
      bgcolor={colors.primary[400]}
      p={3}
      borderRadius="3px"
      mb={3}
    >
      <Avatar
        src={profileImg}
        alt="user"
        sx={{ width: 150, height: 150, mr: 3 }}
      />
      <Box>
        <Typography variant="h2" color={colors.grey[100]} fontWeight="bold">
          Micael “Carlitos” Torres
        </Typography>
        <Typography variant="h5" color={colors.grey[300]}>
          Caloiro
        </Typography>
        <Stack direction="row" spacing={1} mt={1}>
          <Chip label="Pandeireta" color="default" size="small" />
          <Chip label="Voz 1" color="default" size="small" />
        </Stack>
        <Typography mt={1} color={colors.grey[100]}>
          <PhoneIcon fontSize="small" /> 910 123 456
        </Typography>
        <Typography mt={1} color={colors.grey[100]}>
          <EmailIcon fontSize="small" /> carlitos.torres@tuist.pt
        </Typography>
      </Box>
    </Box>
  );
};

export default UserCard;
