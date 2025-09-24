import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { format, isValid } from "date-fns";
import {
  Container,
  Typography,
  Box,
  Chip,
  IconButton,
  Avatar,
  Stack,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

type Member = {
  id: number;
  name: string;
  membershipType: string;
  membershipExpire?: Date | null;
  pt?: string | null;
  referrer?: string | null;
  status?: "Đang tập" | "Hết hạn" | "Tạm dừng";
};

const MOCK_MEMBERS: Member[] = [
  {
    id: 1,
    name: "Nguyễn Văn A",
    membershipType: "1 tháng",
    membershipExpire: new Date(2025, 8, 30),
    pt: "Trần Minh PT",
    referrer: "Lê Thảo (Sales)",
    status: "Đang tập",
  },
  {
    id: 2,
    name: "Trần Thị B",
    membershipType: "6 tháng",
    membershipExpire: new Date(2025, 11, 15),
    pt: "Nguyễn Hoàng PT",
    referrer: "Phạm Quân (Sales)",
    status: "Hết hạn",
  },
  {
    id: 3,
    name: "Lê Văn C",
    membershipType: "12 tháng",
    membershipExpire: new Date(2026, 6, 1),
    pt: null,
    referrer: "Nguyễn Hoa (Sales)",
    status: "Đang tập",
  },
];

const statusColor = (s?: string) => {
  switch (s) {
    case "Đang tập":
      return "success";
    case "Hết hạn":
      return "error";
    default:
      return "warning";
  }
};

export default function App() {
  const columns: GridColDef<Member>[] = [
    {
      field: "avatar",
      headerName: "",
      width: 70,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <Avatar sx={{ bgcolor: "#FFE5CC", color: "#FF7A00", fontWeight: 700 }}>
          {params.row.name.charAt(0)}
        </Avatar>
      ),
    },
    { field: "name", headerName: "Họ tên hội viên", flex: 1, minWidth: 160 },
    { field: "membershipType", headerName: "Gói tập", width: 120 },
    {
      field: "membershipExpire",
      headerName: "Hạn dùng",
      width: 150,
      renderCell: (params) => {
        const d = params.row.membershipExpire;
        return d && isValid(d) ? format(d, "dd/MM/yyyy") : "-";
      },
    },
    {
      field: "pt",
      headerName: "PT phụ trách",
      width: 160,
      renderCell: (params) => params.row.pt || "Không có",
    },
    {
      field: "referrer",
      headerName: "Nhân viên giới thiệu",
      width: 190,
      renderCell: (params) => params.row.referrer || "-",
    },
    {
      field: "status",
      headerName: "Trạng thái",
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.row.status || "-"}
          color={statusColor(params.row.status)}
          size="small"
        />
      ),
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 120,
      sortable: false,
      filterable: false,
      renderCell: () => (
        <Stack direction="row" spacing={0.5}>
          <IconButton size="small" color="primary">
            <VisibilityIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" color="secondary">
            <EditIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" color="error">
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Stack>
      ),
    },
  ];

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h5" gutterBottom>
        Club24 – Quản lý hội viên (Mock Data)
      </Typography>
      <Box
        sx={{ height: 560, bgcolor: "white", borderRadius: 2, boxShadow: 1 }}
      >
        <DataGrid
          rows={MOCK_MEMBERS}
          columns={columns}
          getRowId={(row) => row.id}
          initialState={{
            pagination: { paginationModel: { pageSize: 5, page: 0 } },
          }}
          pageSizeOptions={[5, 10, 20]}
          disableRowSelectionOnClick
        />
      </Box>
    </Container>
  );
}
