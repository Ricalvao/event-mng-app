import { Box, useTheme, Stack, Typography } from "@mui/material";
import UserCard from "../../components/UserCard";
import AnswerList from "../../components/AnswerList";
import { tokens } from "../../theme";

const mockEvents = [
  {
    title: "Primeiro de Dezembro",
    dateRange: "31 Nov-1 Dec 2025",
    location: "Évora",
    category: "Outro",
    rsvp: "Sim",
    responses: {
      caloiros: "9/12",
      veteranos: "10/10",
      incomplete: true
    },
    participants: [],
    color: "purple",
  },
  {
    title: "IX Herminius",
    dateRange: "20-22 Mai 2025",
    location: "Covilhã",
    category: "Festival",
    rsvp: "Sim",
    responses: {
      caloiros: "12/12",
      veteranos: "9/10",
      incomplete: true
    },
    participants: [1,2,3,5],
    color: "red",
  },
  {
    title: "Jantar de Natal",
    dateRange: "17 Dec 2025",
    location: "Maracanã, Lisboa",
    category: "Interno",
    rsvp: "Não",
    responses: {
      caloiros: "12/12",
      veteranos: "10/10",
      incomplete: false
    },
    participants: [1,2],
    color: "green",
  },
];

const Dashboard = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <Box m="20px">
      <UserCard />
      <AnswerList events={mockEvents} />
    </Box>
  );
};

export default Dashboard;
