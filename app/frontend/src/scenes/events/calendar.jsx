import { useState, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import ptLocale from "@fullcalendar/core/locales/pt";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import listPlugin from "@fullcalendar/list";
import AddIcon from "@mui/icons-material/Add";
import {
  Box,
  List,
  ListItem,
  Typography,
  useTheme,
  IconButton,
  Tooltip,
} from "@mui/material";
import EventCreateDialog from "../../components/EventCreateDialog";
import EventDetailsDialog from "../../components/EventDetailsDialog";
import { tokens } from "../../theme";
import { eventApi } from "../../api/axios";

const Events = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [currentEvents, setCurrentEvents] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [eventPrefill, setEventPrefill] = useState(null);


  const typeColors = {
    festival: "#e91e63",
    interno: "#3f51b5",
    pago: "#ff9800",
    tecnico: "#009688",
    outro: "#9c27b0",
    externo: "#00acc1",
  };


  const fetchEvents = async () => {
    try {
      const res = await eventApi.get("/events");
      const formatted = res.data.map((ev) => {
        const bgColor = typeColors[ev.type] || colors.grey[400];

        return {
          id: ev.id,
          title: ev.name,
          start: ev.start_timestamp,
          end: ev.end_timestamp,
          allDay: ev.all_day,
          backgroundColor: bgColor,  // calendar color
          borderColor: bgColor,
          textColor: colors.grey[100],
          extendedProps: {
            description: ev.description,
            location: ev.location,
            type: ev.type,
            typeColor: bgColor, // used for sidebar
          },
        };
      });

      setCurrentEvents(formatted);
    } catch (err) {
      console.error("Failed to fetch events:", err);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleEventClick = (selected) => {
    const event = selected.event;
    setSelectedEvent({
      id: event.id,
      title: event.title,
      start: event.start,
      end: event.end,
      all_day: event.allDay,
      description: event.extendedProps.description,
      location: event.extendedProps.location,
      type: event.extendedProps.type,
      typeColor: event.extendedProps.typeColor,
    });
  };

  const handleDateClick = (arg) => {
    const clickedDate = arg.dateStr;
    setEventPrefill({
      start_date: clickedDate.slice(0, 10),
      start_time: clickedDate.length > 10 ? clickedDate.slice(11, 16) : "",
    });
    setOpenModal(true);
  };

  const handleSelect = (arg) => {
    const startDate = arg.startStr.slice(0, 10);
    const startTime = arg.startStr.slice(11, 16);
    const endDate = arg.endStr.slice(0, 10);
    const endTime = arg.endStr.slice(11, 16);

    setEventPrefill({
      start_date: startDate,
      start_time: startTime,
      end_date: endDate,
      end_time: endTime,
    });
    setOpenModal(true);
  };

  return (
    <Box m="20px">
      <Box display="flex" justifyContent="space-between">
        {/* Sidebar */}
        <Box
          width="260px"
          backgroundColor={colors.primary[400]}
          p="15px"
          borderRadius="4px"
        >
          <Box display="flex" alignItems="center" justifyContent="space-between" mb="10px">
            <Typography variant="h3">Eventos</Typography>
            <Tooltip title="Criar novo evento">
              <IconButton size="small" onClick={() => setOpenModal(true)}>
                <AddIcon sx={{ fontSize: "20px", color: colors.grey[300] }} />
              </IconButton>
            </Tooltip>
          </Box>
          <Box mt="15px" maxHeight="75vh" overflow="auto">
            <List>
              {currentEvents.map((event) => (
                <ListItem
                  key={event.id}
                  onClick={() =>
                    setSelectedEvent({
                      id: event.id,
                      title: event.title,
                      start: event.start,
                      end: event.end,
                      all_day: event.all_day,
                      description: event.extendedProps.description,
                      location: event.extendedProps.location,
                      type: event.extendedProps.type,
                      typeColor: event.extendedProps.typeColor,
                    })
                  }
                  sx={{
                    backgroundColor: event.extendedProps.typeColor,
                    margin: "6px 0",
                    padding: "0 12px",
                    borderRadius: "20px",
                    cursor: "pointer",
                    minHeight: "25px",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 500,
                      fontSize: "0.8rem",
                      color: colors.grey[100],
                      whiteSpace: "nowrap",
                      marginRight: "10px",
                      flexShrink: 0,
                    }}
                  >
                    {new Date(event.start).toLocaleDateString("pt-PT", {
                      day: "2-digit",
                      month: "2-digit",
                    })}
                  </Typography>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: "0.8rem",
                      color: colors.grey[100],
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {event.title}
                  </Typography>
                </ListItem>
              ))}
            </List>
          </Box>
        </Box>

        {/* Calendar */}
        <Box flex="1 1 100%" ml="15px">
          <FullCalendar
            locale={ptLocale}
            height="75vh"
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin]}
            headerToolbar={{
              left: "prev,next today",
              center: "title",
              right: "dayGridMonth,timeGridWeek,timeGridDay,listMonth",
            }}
            initialView="dayGridMonth"
            editable={false}
            selectable={true}
            dayMaxEvents={true}
            events={currentEvents}
            eventClick={handleEventClick}
            dateClick={handleDateClick}
            select={handleSelect}
            eventTimeFormat={{
              hour: '2-digit',
              minute: '2-digit',
              hour12: false,
            }}
            eventDidMount={(info) => {
              info.el.style.cursor = "pointer";
            }}
          />

        </Box>
      </Box>

      <EventCreateDialog
        open={openModal}
        onClose={() => {
          setOpenModal(false);
          setEventPrefill(null);
        }}
        onSubmit={async (values, { resetForm }) => {
          await eventApi.post("/events", values);
          await fetchEvents();
          resetForm();
          setOpenModal(false);
          setEventPrefill(null);
        }}
        colors={colors}
        prefill={eventPrefill}
      />


      <EventDetailsDialog
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
        onDelete={fetchEvents}
        colors={colors}
      />
    </Box>
  );
};

export default Events;
