import {
  Dialog,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  Avatar,
  Chip,
  Box,
  Select,
  MenuItem,
  TextField,
  FormControl,
  InputLabel,
} from "@mui/material";
import { useState } from "react";
import { answerApi } from "../api/axios";

const AnswerEditDialog = ({ open, onClose, answer, onSuccess, colors }) => {
  const [response, setResponse] = useState(answer?.response?.toUpperCase() || "");
  const [comment, setComment] = useState(answer?.comment || "");

  const handleSave = async () => {
    try {
      await answerApi.put(`/answers/${answer.event_id}/${answer.member_id}`, {
        response: response.toLowerCase(),
        comment,
      });
      onSuccess?.();
      onClose();
    } catch (err) {
      console.error("Erro ao salvar resposta:", err.message);
    }
  };

  const handleDelete = async () => {
    try {
      await answerApi.delete(`/answers/${answer.event_id}/${answer.member_id}`);
      onSuccess?.();
      onClose();
    } catch (err) {
      console.error("Erro ao apagar resposta:", err.message);
    }
  };

  if (!answer) return null;

  const getInitial = (name) => name?.trim()[0]?.toUpperCase() || "?";

  const formatDisplayName = (a) => {
    const name = a.name || a.display_name || "";
    const nickname = a.nickname;
    if (nickname && name.includes(nickname)) return name;
    if (nickname) return `${name.split(" ")[0]} “${nickname}” ${name.split(" ").slice(1).join(" ")}`;
    return name;
  };

  const HIERARCHY_LABELS_PT = {
    caloiro: "Caloiro",
    veterano: "Veterano",
    anciao: "Ancião",
  };


  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogContent sx={{ backgroundColor: colors.primary[400], color: colors.grey[100], p: 4 }}>
        {/* Header */}
        <Box display="flex" flexDirection="column" alignItems="center" mb={3}>
          <Avatar
            sx={{
              bgcolor: colors.blueAccent[500],
              width: 80,
              height: 80,
              fontSize: 36,
              mb: 2,
            }}
          >
            {getInitial(answer.display_name || answer.name)}
          </Avatar>
          <Typography variant="h4" fontWeight="bold" align="center">
            {formatDisplayName(answer)}
          </Typography>
          <Typography variant="h6" color={colors.grey[300]}>{HIERARCHY_LABELS_PT[answer.hierarchy]}</Typography>
          <Box mt={1} display="flex" gap={1} flexWrap="wrap">
            {answer.instrument && (
              <Chip label={answer.instrument} size="small" sx={{ bgcolor: colors.blueAccent[700], color: colors.grey[100] }} />
            )}
            {answer.voice && (
              <Chip label={answer.voice} size="small" sx={{ bgcolor: colors.blueAccent[700], color: colors.grey[100] }} />
            )}
          </Box>
        </Box>

        {/* Editable Fields */}
        <FormControl fullWidth sx={{ mt: 2 }}>
          <InputLabel id="type-label" sx={{ color: colors.grey[100] }}>
            Resposta
          </InputLabel>
          <Select
            labelId="type-label"
            label="Resposta"
            value={response}
            onChange={(e) => setResponse(e.target.value)}
            sx={{ color: colors.grey[100] }}
          >
            <MenuItem value="YES">Sim</MenuItem>
            <MenuItem value="NO">Não</MenuItem>
            <MenuItem value="EPN">EPN</MenuItem>
            <MenuItem value="EPS">EPS</MenuItem>
          </Select>
        </FormControl>

        <TextField
          label="Comentário"
          fullWidth
          multiline
          rows={3}
          sx={{ mt: 3 }}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          InputProps={{ style: { color: colors.grey[100] } }}
          InputLabelProps={{ style: { color: colors.grey[100] } }}
        />
      </DialogContent>

      <DialogActions sx={{ backgroundColor: colors.primary[400], p: 2 }}>
        <Button onClick={onClose} sx={{ color: colors.grey[100] }}>
          Cancelar
        </Button>
        <Button onClick={handleDelete} color="error" variant="outlined">
          Apagar
        </Button>
        <Button
          onClick={handleSave}
          variant="contained"
          color="secondary"
          disabled={!response}
        >
          Salvar Alterações
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AnswerEditDialog;
