import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Typography,
} from "@mui/material";

const API_URL = "https://adi-teacher-api.onrender.com";

export default function SiteDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [site, setSite] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    setSite(null);

    axios
      .get(`${API_URL}/sites/${id}`, { signal: controller.signal })
      .then(({ data }) => {
        setSite(data);
        setLoading(false);
      })
      .catch((err) => {
        if (axios.isCancel(err)) return;
        if (err.response?.status === 404) {
          setError("not-found");
        } else {
          setError("failed");
        }
        setLoading(false);
      });

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <title>טוען... - מדריך טיולים</title>
        <CircularProgress size={24} />
        <Typography>טוען...</Typography>
      </Box>
    );
  }

  if (error === "not-found") {
    return (
      <Box>
        <title>האתר לא נמצא - מדריך טיולים</title>
        <Alert severity="warning" sx={{ mb: 2 }}>
          האתר לא נמצא
        </Alert>
        <Button variant="contained" component={Link} to="/sites">
          חזרה לרשימת האתרים
        </Button>
      </Box>
    );
  }

  if (error === "failed") {
    return (
      <Box>
        <title>שגיאה - מדריך טיולים</title>
        <Alert severity="error" sx={{ mb: 2 }}>
          הטעינה נכשלה
        </Alert>
        <Button variant="outlined" onClick={() => navigate(-1)}>
          חזרה
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <title>{`${site.name} - מדריך טיולים`}</title>

      <Card sx={{ maxWidth: 600 }}>
        <CardContent>
          <Typography variant="h4" gutterBottom>
            {site.name}
          </Typography>

          <Chip label={`אזור: ${site.area}`} color="primary" sx={{ mb: 2 }} />

          <Typography variant="body1" paragraph>
            {site.description}
          </Typography>

          <Button variant="outlined" onClick={() => navigate(-1)}>
            חזרה
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}