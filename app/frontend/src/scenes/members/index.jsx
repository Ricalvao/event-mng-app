import { useState, useEffect } from "react";
import { Box } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { ptBR } from "@mui/x-data-grid/locales";
import { tokens } from "../../theme";
import { useTheme } from "@mui/material";
import { memberApi } from "../../api/axios";

const Members = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [members, setMembers] = useState([]);

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const res = await memberApi.get("/members");
        setMembers(res.data);
      } catch (err) {
        console.error("Error fetching members", err);
      }
    };

    fetchMembers();
  }, []);

  const columns = [
    { field: "id", headerName: "ID", flex: 0.5, hide: true },
    { field: "nickname", headerName: "Nickname", flex: 1, hide: true },
    {
      field: "display_name",
      headerName: "Nome",
      flex: 1,
    },
    { field: "instrument", headerName: "Instrumento", flex: 1 },
    { field: "voice", headerName: "Voz", flex: 1 },
    { field: "hierarchy", headerName: "Hierarquia", flex: 1 },
    { field: "phone", headerName: "Telefone", flex: 1 },
    { field: "email", headerName: "Email", flex: 1 },
  ];

  return (
    <Box m="20px">
      <Box
        m="40px 0 0 0"
        height="75vh"
        sx={{
          "& .MuiDataGrid-root": { border: "none" },
          "& .MuiDataGrid-cell": { borderBottom: "none" },
          "& .name-column--cell": { color: colors.greenAccent[700] },
          "& .MuiDataGrid-columnHeaders": {
            backgroundColor: colors.blueAccent[800],
            borderBottom: "none",
          },
          "& .MuiDataGrid-virtualScroller": {
            backgroundColor: colors.primary[400],
          },
          "& .MuiDataGrid-footerContainer": {
            borderTop: "none",
            backgroundColor: colors.blueAccent[800],
          },
          "& .MuiCheckbox-root": {
            color: `${colors.greenAccent[200]} !important`,
          },
          "& .MuiDataGrid-toolbarContainer .MuiButton-text": {
            color: `${colors.grey[100]} !important`,
          },
        }}
      >
        <DataGrid
          rows={members}
          columns={columns}
          components={{ Toolbar: GridToolbar }}
          getRowId={(row) => row.id}
          localeText={ptBR.components.MuiDataGrid.defaultProps.localeText}
        />
      </Box>
    </Box>
  );
};

export default Members;
