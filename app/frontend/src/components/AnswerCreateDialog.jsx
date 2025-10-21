import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  TextField,
  Autocomplete,
} from "@mui/material";
import { useEffect, useState } from "react";
import { answerApi, memberApi } from "../api/axios";

const AnswerCreateDialog = ({ open, onClose, onSuccess, eventId, colors, prefill }) => {
  const [members, setMembers] = useState([]);
  const [selectedMember, setSelectedMember] = useState("");
  const [answerType, setAnswerType] = useState("");
  const [comment, setComment] = useState("");

  useEffect(() => {
    if (open) {
      fetchMembers();
      if (prefill) {
        setSelectedMember(prefill.memberId);
        setAnswerType(prefill.response?.toUpperCase());
        setComment(prefill.comment ?? "");
      } else {
        setSelectedMember("");
        setAnswerType("");
        setComment("");
      }
    }
  }, [open, prefill]);

  const fetchMembers = async () => {
    try {
      const res = await memberApi.get("/members");
      setMembers(res.data);
    } catch (err) {
      console.error("Erro ao carregar membros:", err.message);
    }
  };

  const handleSubmit = async () => {
    if (!selectedMember || !answerType) return;
    try {
      await answerApi.put(`/answers/${eventId}/${selectedMember}`, {
        response: answerType.toLowerCase(),
        comment,
      });
      onSuccess?.();
    } catch (err) {
      console.error("Erro ao criar/editar resposta:", err.message);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ backgroundColor: colors.primary[400], color: colors.grey[100] }}>
        {prefill ? "Editar Resposta" : "Adicionar Resposta"}
      </DialogTitle>

      <DialogContent sx={{ backgroundColor: colors.primary[400], color: colors.grey[100] }}>
        <FormControl fullWidth sx={{ mt: 2 }}>
          <Autocomplete
            options={members}
            getOptionLabel={(m) => m.display_name || m.name || "(Sem nome)"}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            value={members.find((m) => m.id === selectedMember) || null}
            onChange={(e, newValue) => setSelectedMember(newValue?.id ?? "")}
            disabled={!!prefill}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Membro"
                sx={{
                  input: { color: colors.grey[100] },
                  label: { color: colors.grey[100] },
                }}
                InputProps={{
                  ...params.InputProps,
                  style: { color: colors.grey[100] },
                }}
              />
            )}
          />
        </FormControl>


        <FormControl fullWidth sx={{ mt: 3 }}>
          <InputLabel id="type-label" sx={{ color: colors.grey[100] }}>
            Resposta
          </InputLabel>
          <Select
            labelId="type-label"
            label="Resposta"
            value={answerType}
            onChange={(e) => setAnswerType(e.target.value)}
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

      <DialogActions sx={{ backgroundColor: colors.primary[400] }}>
        <Button onClick={onClose} sx={{ color: colors.grey[100] }}>
          Cancelar
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          color="secondary"
          disabled={!selectedMember || !answerType}
        >
          {prefill ? "Salvar Alterações" : "Adicionar"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AnswerCreateDialog;
