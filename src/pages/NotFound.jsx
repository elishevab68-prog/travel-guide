import { Link } from "react-router";
import { Typography, Button, Box } from "@mui/material";

export default function NotFound() {
  return (
    <Box>
      <title>הדף לא נמצא - מדריך טיולים</title>
      <Typography variant="h4" gutterBottom>
        404 - הדף לא נמצא
      </Typography>
      <Typography paragraph>
        הכתובת שחיפשת לא קיימת במערכת.
      </Typography>
      <Button variant="contained" component={Link} to="/">
        חזרה לדף הבית
      </Button>
    </Box>
  );
}