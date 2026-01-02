import { Box, Typography } from "@mui/material";

export default function AppFooter() {
  return (
    <Box
      sx={{
        mt: 4,
        py: 2,
        px: 3,
        borderTop: "1px solid #e0e0e0",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#fff",
      }}
    >
      <Typography fontWeight={700}>
        🔥 MedVantage <span style={{ color: "#e53935" }}>❤️</span>
      </Typography>

      <Typography variant="caption" color="text.secondary">
        © 2025 MedVantage. All rights reserved.
      </Typography>
    </Box>
  );
}
