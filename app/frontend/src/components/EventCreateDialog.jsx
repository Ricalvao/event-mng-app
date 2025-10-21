import {
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";

const validationSchema = yup.object().shape({
  name: yup.string().required("Obrigatório"),
  type: yup.string().required("Obrigatório"),
  start_date: yup.string().required("Obrigatório"),
  start_time: yup.string().when("all_day", {
    is: false,
    then: yup.string().required("Obrigatório"),
  }),
});

const EventCreateDialog = ({ open, onClose, onSubmit, colors, prefill }) => {
  const initialValues = {
    name: "",
    description: "",
    location: "",
    type: "interno",
    all_day: false,
    start_date: prefill?.start_date || "",
    start_time: prefill?.start_time || "",
    end_date: prefill?.end_date || "",
    end_time: prefill?.end_time || "",
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ backgroundColor: colors.primary[400], color: colors.grey[100] }}>
        Criar Novo Evento
      </DialogTitle>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={(values, { resetForm }) => {
          const { start_date, start_time, end_date, end_time, all_day } = values;

          const start_timestamp = all_day
            ? `${start_date}T00:00:00`
            : `${start_date}T${start_time}`;

          const end_timestamp =
            !all_day && end_date && end_time
              ? `${end_date}T${end_time}`
              : all_day
              ? `${start_date}T23:59:59`
              : null;

          const payload = {
            name: values.name,
            description: values.description,
            location: values.location,
            type: values.type,
            all_day,
            start_timestamp,
            end_timestamp,
          };

          onSubmit(payload, { resetForm });
        }}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          handleSubmit,
          setFieldValue,
        }) => (
          <form onSubmit={handleSubmit}>
            <DialogContent
              sx={{
                backgroundColor: colors.primary[400],
                color: colors.grey[100],
                py: 3,
              }}
            >
              <TextField
                label="Nome"
                name="name"
                fullWidth
                variant="filled"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.name && !!errors.name}
                helperText={touched.name && errors.name}
                sx={{
                  mb: 2,
                  "& .MuiFilledInput-root": {
                    backgroundColor: colors.primary[500], // background
                    color: colors.grey[300],              // text color
                  },
                  "& .MuiInputLabel-root": {
                    color: colors.grey[300],              // label color
                  },
                  "& .MuiFilledInput-underline:before": {
                    borderBottomColor: colors.grey[100],  // underline default
                  },
                }}
              />

              <TextField
                label="Descrição"
                name="description"
                fullWidth
                multiline
                variant="filled"
                value={values.description}
                onChange={handleChange}
                onBlur={handleBlur}
                sx={{
                  mb: 2,
                  "& .MuiFilledInput-root": {
                    backgroundColor: colors.primary[500], // background
                    color: colors.grey[300],              // text color
                  },
                  "& .MuiInputLabel-root": {
                    color: colors.grey[300],              // label color
                  },
                  "& .MuiFilledInput-underline:before": {
                    borderBottomColor: colors.grey[600],  // underline default
                  },
                }}
              />

              <FormControlLabel
                control={
                  <Checkbox
                    checked={values.all_day}
                    onChange={(e) => setFieldValue("all_day", e.target.checked)}
                    name="all_day"
                    sx={{ 
                      '&.Mui-checked': {
                        color: colors.grey[100], // checked color
                      },
                    }}
                  />
                }
                label="Dia inteiro"
                sx={{ mb: 2 }}
              />

              <Box display="flex" gap={2} mb={2}>
                <TextField
                  label="Data de início"
                  fullWidth
                  variant="filled"
                  type="date"
                  name="start_date"
                  InputLabelProps={{ shrink: true }}
                  value={values.start_date}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.start_date && !!errors.start_date}
                  helperText={touched.start_date && errors.start_date}
                  sx={{
                    mb: 2,
                    "& .MuiFilledInput-root": {
                      backgroundColor: colors.primary[500], // background
                      color: colors.grey[300],              // text color
                    },
                    "& .MuiInputLabel-root": {
                      color: colors.grey[300],              // label color
                    },
                    "& .MuiFilledInput-underline:before": {
                      borderBottomColor: colors.grey[600],  // underline default
                    },
                    "& input[type='date']::-webkit-calendar-picker-indicator": {
                      filter: "invert(1)",
                    },
                  }}
                />

                {!values.all_day && (
                  <TextField
                    label="Hora de início"
                    fullWidth
                    variant="filled"
                    type="time"
                    name="start_time"
                    InputLabelProps={{ shrink: true }}
                    inputProps={{ step: 300 }}
                    value={values.start_time}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.start_time && !!errors.start_time}
                    helperText={touched.start_time && errors.start_time}
                    sx={{
                      mb: 2,
                      "& .MuiFilledInput-root": {
                        backgroundColor: colors.primary[500], // background
                        color: colors.grey[300],              // text color
                      },
                      "& .MuiInputLabel-root": {
                        color: colors.grey[300],              // label color
                      },
                      "& .MuiFilledInput-underline:before": {
                        borderBottomColor: colors.grey[600],  // underline default
                      },
                      "& input[type='time']::-webkit-calendar-picker-indicator": {
                        filter: "invert(1)",
                      },
                    }}
                  />
                )}
              </Box>

              {!values.all_day && (
                <Box display="flex" gap={2} mb={2}>
                  <TextField
                    label="Data de fim (opcional)"
                    fullWidth
                    variant="filled"
                    type="date"
                    name="end_date"
                    InputLabelProps={{ shrink: true }}
                    value={values.end_date}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    sx={{
                      mb: 2,
                      "& .MuiFilledInput-root": {
                        backgroundColor: colors.primary[500], // background
                        color: colors.grey[300],              // text color
                      },
                      "& .MuiInputLabel-root": {
                        color: colors.grey[300],              // label color
                      },
                      "& .MuiFilledInput-underline:before": {
                        borderBottomColor: colors.grey[600],  // underline default
                      },
                      "& input[type='date']::-webkit-calendar-picker-indicator": {
                        filter: "invert(1)",
                      },
                    }}
                  />
                  <TextField
                    label="Hora de fim (opcional)"
                    fullWidth
                    variant="filled"
                    type="time"
                    name="end_time"
                    InputLabelProps={{ shrink: true }}
                    inputProps={{ step: 300 }}
                    value={values.end_time}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    sx={{
                      mb: 2,
                      "& .MuiFilledInput-root": {
                        backgroundColor: colors.primary[500], // background
                        color: colors.grey[300],              // text color
                      },
                      "& .MuiInputLabel-root": {
                        color: colors.grey[300],              // label color
                      },
                      "& .MuiFilledInput-underline:before": {
                        borderBottomColor: colors.grey[600],  // underline default
                      },
                      "& input[type='time']::-webkit-calendar-picker-indicator": {
                        filter: "invert(1)",
                      },
                    }}
                  />
                </Box>
              )}

              <TextField
                label="Local"
                name="location"
                fullWidth
                variant="filled"
                value={values.location}
                onChange={handleChange}
                onBlur={handleBlur}
                    sx={{
                      mb: 2,
                      "& .MuiFilledInput-root": {
                        backgroundColor: colors.primary[500], // background
                        color: colors.grey[300],              // text color
                      },
                      "& .MuiInputLabel-root": {
                        color: colors.grey[300],              // label color
                      },
                      "& .MuiFilledInput-underline:before": {
                        borderBottomColor: colors.grey[600],  // underline default
                      },
                    }}
              />

              <TextField
                select
                label="Tipo"
                name="type"
                fullWidth
                variant="filled"
                value={values.type}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.type && !!errors.type}
                helperText={touched.type && errors.type}
                    sx={{
                      mb: 2,
                      "& .MuiFilledInput-root": {
                        backgroundColor: colors.primary[500], // background
                        color: colors.grey[300],              // text color
                      },
                      "& .MuiInputLabel-root": {
                        color: colors.grey[300],              // label color
                      },
                      "& .MuiFilledInput-underline:before": {
                        borderBottomColor: colors.grey[600],  // underline default
                      },
                    }}
              >
                {["festival", "interno", "pago", "tecnico", "outro", "externo"].map(
                  (option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  )
                )}
              </TextField>
            </DialogContent>

            <DialogActions sx={{ backgroundColor: colors.primary[400] }}>
              <Button onClick={onClose} sx={{ color: colors.grey[100] }}>
                Cancelar
              </Button>
              <Button type="submit" variant="contained" color="secondary">
                Criar
              </Button>
            </DialogActions>
          </form>
        )}
      </Formik>
    </Dialog>
  );
};

export default EventCreateDialog;
