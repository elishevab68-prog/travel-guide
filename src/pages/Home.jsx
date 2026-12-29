import { Link } from "react-router";
import { Typography, Button, Box } from "@mui/material";

export default function Home() {
  return (
    <Box>
      <title>מדריך טיולים</title>
      <Typography variant="h4" gutterBottom>
        ברוכים הבאים למדריך הטיולים
      </Typography>
      <Typography paragraph>
        כאן תוכלי למצוא רשימה של אתרי טיול נבחרים בארץ, לחפש לפי שם ולצפות בפרטים של כל אתר.
      </Typography>
      <Button variant="contained" component={Link} to="/sites">
        לרשימת האתרים
      </Button>
    </Box>
  );
}