import {
  Box,
  Dialog,
  DialogContent,
  Typography,
  Button,
  Avatar,
  Grid,
  Tabs,
  Tab,
  IconButton,
  Tooltip,
  AppBar,
  Toolbar,
  Slide,
  Badge,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import CommentIcon from '@mui/icons-material/Comment';
// import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { eventApi, answerApi } from "../api/axios";
import AnswerCreateDialog from "./AnswerCreateDialog";
import AnswerDetailsDialog from "./AnswerDetailsDialog";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});


const EventDetailsDialog = ({ event, onClose, colors, onDelete }) => {
  const [answers, setAnswers] = useState({ yes: [], no: [], eps: [], epn: [] });
  const [tab, setTab] = useState("yes");
  const [openAnswerDialog, setOpenAnswerDialog] = useState(false);
  const [viewingAnswer, setViewingAnswer] = useState(null);

  useEffect(() => {
    if (event?.id) fetchAnswers();
  }, [event]);

  const [summary, setSummary] = useState(null);
  const fetchAnswers = async () => {
    try {
      const res = await answerApi.get(`/answers/${event.id}`);
      const fullList = res.data.answers; // full list of answers
      const grouped = { yes: [], no: [], eps: [], epn: [] };

      for (const answer of fullList) {
        const type = answer.response?.toLowerCase();
        if (grouped[type]) grouped[type].push(answer);
      }

      setAnswers(grouped); // for tab display
      setSummary({
        total: res.data.total,
        answered: res.data.answered,
        instruments: res.data.instruments,
        voices: res.data.voices,
      });
    } catch (err) {
      console.error("Erro ao buscar respostas:", err);
    }
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("pt-PT", { year: "numeric", month: "long", day: "numeric" });
  const formatTime = (date) =>
    new Date(date).toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" });

  const renderDateInfo = () => {
    const start = new Date(event.start);
    const end = event.end ? new Date(event.end) : null;
    const isSameDay = end && start.toDateString() === end.toDateString();
    if (event.all_day) {
      return end && !isSameDay ? `${formatDate(start)} até ${formatDate(end)}` : `Dia: ${formatDate(start)}`;
    } else {
      return end
        ? isSameDay
          ? `${formatDate(start)} das ${formatTime(start)} às ${formatTime(end)}`
          : `${formatDate(start)} ${formatTime(start)} até ${formatDate(end)} ${formatTime(end)}`
        : `${formatDate(start)} ${formatTime(start)}`;
    }
  };

  const handleDelete = async () => {
    try {
      await eventApi.delete(`/events/${event.id}`);
      onDelete?.();
      handleClose();
    } catch (err) {
      console.error("Erro ao apagar evento:", err);
    }
  };

  const handleClose = () => {
    setOpenAnswerDialog(false);
    setTimeout(() => onClose?.(), 0);
  };

  if (!event || !event.start) return null;

  const typeColor = event.typeColor;

  const INSTRUMENT_LABELS = {
    "Pandeireta": "Pandeiretas",
    "Guitarra": "Guitarras",
    "Contrabaixo": "Contrabaixos",
    "Cavaquinho": "Cavaquinhos",
    "Violino": "Violinos",
    "Percussão": "Percussões",
    "Flauta": "Flautas",
    "Bandolim": "Bandolins",
    "Acordeão": "Acordeões",
  };

  const ALL_VOICES = [
    "Voz 1", "Voz 2", "Voz 3", "Voz 4"
  ];

  const RESPONSE_LABELS_PT = {
    yes: "Sim",
    no: "Não",
    eps: "EPS",
    epn: "EPN",
  };

  return (
    <Dialog
      open={!!event}
      onClose={handleClose}
      fullScreen
      TransitionComponent={Transition}
      PaperProps={{
        sx: {
          backgroundColor: colors.primary[400],
          color: colors.grey[100],
        },
      }}
    >
      <AppBar sx={{ position: "relative", backgroundColor: colors.primary[800] }}>
        <Toolbar>
          <IconButton edge="start" color="inherit" onClick={handleClose} aria-label="close">
            <CloseIcon />
          </IconButton>
          <Typography sx={{ ml: 2, flex: 1 }} variant="h4">
            Detalhes do Evento
          </Typography>
          {/* <Tooltip title="Editar Evento">
            <IconButton sx={{ mr: 1 }} onClick={() => console.log("TODO: Edit event")}>
              <EditIcon sx={{ color: colors.grey[100] }} />
            </IconButton>
          </Tooltip> */}

          <Tooltip title="Apagar Evento">
            <IconButton color="error" onClick={handleDelete}>
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        </Toolbar>
      </AppBar>

      <DialogContent sx={{ backgroundColor: colors.primary[400], color: colors.grey[100], padding: "24px" }}>
        <Box mb={3}>
          <Box display="flex" alignItems="center" gap={1} mb={2}>
            <Box
              px={1.5}
              py={0.5}
              borderRadius="12px"
              fontWeight="bold"
              fontSize="0.875rem"
              bgcolor={typeColor}
              color={colors.grey[100]}
              lineHeight={1}
            >
              {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
            </Box>
            <Typography variant="h3" fontWeight={600}>
              {event.title}
            </Typography>
          </Box>

          {event.description && (
            <Typography variant="body1" paragraph>
              <strong>Descrição:</strong> {event.description}
            </Typography>
          )}

          <Typography variant="body1" paragraph>
            <strong>Data:</strong> {renderDateInfo()}
          </Typography>

          {event.location && (
            <Typography variant="body1" paragraph>
              <strong>Local:</strong> {event.location}
            </Typography>
          )}
        </Box>

        <Box mt={4} display="flex" gap={2}>
          {/* Respostas section (flex-grow) */}
          <Box
            flex={1}
            borderRadius="5px"
            overflow="hidden"
            sx={{ backgroundColor: colors.primary[500] }}
          >
            <Box
              px={2}
              py={1}
              display="flex"
              alignItems="center"
              justifyContent="space-between"
              sx={{ backgroundColor: colors.primary[600] }}
            >
              <Box>
                <Typography variant="h4" color={colors.grey[100]}>
                  Respostas
                </Typography>
                {summary && (
                  <Typography variant="body2" color={colors.grey[300]}>
                    Caloiros {summary.answered.caloiro}/{summary.total.caloiro} &nbsp;&nbsp;
                    Veteranos {summary.answered.veterano}/{summary.total.veterano} &nbsp;&nbsp;
                    Anciãos {summary.answered.anciao}/{summary.total.anciao}
                  </Typography>
                )}
              </Box>

              <Tooltip title="Adicionar Resposta">
                <Button
                  variant="outlined"
                  color="secondary"
                  size="small"
                  onClick={() => setOpenAnswerDialog(true)}
                  startIcon={<AddIcon />}
                >
                  Adicionar
                </Button>
              </Tooltip>
            </Box>

            <Tabs
              value={tab}
              onChange={(e, v) => setTab(v)}
              textColor="inherit"
              indicatorColor="secondary"
              sx={{
                px: 2,
                backgroundColor: colors.primary[600],
                borderBottom: `1px solid ${colors.primary[500]}`
              }}
            >
              {Object.entries(answers).map(([key, list]) => (
                <Tab
                  key={key}
                  label={`${RESPONSE_LABELS_PT[key] ?? key} (${list.length})`}
                  value={key}
                />
              ))}
            </Tabs>

            <Box px={2} py={2}>
              <Grid container spacing={2}>
                {answers[tab].map((a, i) => {
                  const name = a.display_name ?? "?";
                  const comment = a.comment;

                  return (
                    <Grid item key={`${a.event_id}-${a.member_id}-${i}`}>
                      <Tooltip
                        title={
                          <Box>
                            <Typography variant="body2" fontWeight="bold">{name}</Typography>
                            {comment && (
                              <Typography variant="caption" color="text.secondary">{comment}</Typography>
                            )}
                          </Box>
                        }
                        arrow
                      >
                        <Badge
                          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                          overlap="circular"
                          invisible={!comment}
                          badgeContent={
                            comment ? (
                              <CommentIcon
                                sx={{ fontSize: 16, color: colors.greenAccent[400], backgroundColor: colors.primary[600], borderRadius: "50%", padding: "2px" }}
                              />
                            ) : null
                          }
                        >
                          <Avatar
                            sx={{ bgcolor: colors.blueAccent[400], cursor: "pointer" }}
                            onClick={() => setViewingAnswer(a)}
                          >
                            {name[0]?.toUpperCase() ?? "?"}
                          </Avatar>
                        </Badge>
                      </Tooltip>
                    </Grid>
                  );
                })}
              </Grid>
            </Box>
          </Box>

          {/* Naipes box (fixed width) */}
          {summary && (
            <Box
              sx={{
                backgroundColor: colors.primary[600],
                p: 2,
                borderRadius: "5px",
                minWidth: "200px",
              }}
            >
              <Typography variant="h4" mb={2} color={colors.grey[100]}>
                Naipes
              </Typography>

              <Box display="flex" gap={2}>
                {/* Instruments column */}
                <Box>
                  <Typography variant="h6" mb={1} color={colors.grey[300]}>
                    Instrumentos
                  </Typography>
                  {Object.entries(INSTRUMENT_LABELS).map(([dbValue, label]) => (
                    <Typography key={dbValue} variant="body2" color={colors.grey[100]}>
                      {label}: {summary.instruments[dbValue] ?? 0}
                    </Typography>
      ))}
                </Box>

                {/* Voices column */}
                <Box>
                  <Typography variant="h6" mb={1} color={colors.grey[300]}>
                    Vozes
                  </Typography>
                  {ALL_VOICES.map((voice) => (
                    <Typography key={voice} variant="body2" color={colors.grey[100]}>
                      {voice}: {summary.voices[voice] ?? 0}
                    </Typography>
                  ))}
                </Box>
              </Box>
            </Box>
          )}
        </Box>

      </DialogContent>

      <AnswerCreateDialog
        open={openAnswerDialog}
        onClose={() => setOpenAnswerDialog(false)}
        onSuccess={() => {
          setOpenAnswerDialog(false);
          fetchAnswers();
        }}
        eventId={event.id}
        colors={colors}
      />

      {viewingAnswer && (
        <AnswerDetailsDialog
          open={!!viewingAnswer}
          onClose={() => setViewingAnswer(null)}
          answer={viewingAnswer}
          colors={colors}
          onSuccess={() => {
            setViewingAnswer(null);
            fetchAnswers();
          }}
        />
      )}
    </Dialog>
  );
};

export default EventDetailsDialog;
