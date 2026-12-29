import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

const API_URL = "https://adi-teacher-api.onrender.com";

export default function Sites() {
  const [sites, setSites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const q = searchParams.get("q") || "";

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(false);

    axios
      .get(`${API_URL}/sites`, { signal: controller.signal })
      .then(({ data }) => {
        setSites(data);
        setLoading(false);
      })
      .catch((err) => {
        if (axios.isCancel(err)) return;
        setError(true);
        setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const handleSearch = (formData) => {
    const value = (formData.get("q") || "").trim();
    if (value) {
      setSearchParams({ q: value });
    } else {
      setSearchParams({});
    }
  };

  const handleRandomSite = () => {
    if (sites.length === 0) return;
    const randomIndex = Math.floor(Math.random() * sites.length);
    navigate(`/sites/${sites[randomIndex].id}`);
  };

  const filteredSites = sites.filter((site) =>
    site.name.includes(q)
  );

  return (
    <Box>
      <title>כל האתרים - מדריך טיולים</title>

      <Typography variant="h4" gutterBottom>
        אתרי טיול
      </Typography>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ mb: 3 }}
        alignItems={{ sm: "center" }}
      >
        <Box
          component="form"
          action={handleSearch}
          sx={{ display: "flex", gap: 1, flex: 1 }}
        >
          <TextField
            key={q}
            name="q"
            defaultValue={q}
            label="חיפוש לפי שם אתר"
            size="small"
            fullWidth
          />
          <Button type="submit" variant="contained">
            חיפוש
          </Button>
        </Box>

        <Button
          variant="outlined"
          onClick={handleRandomSite}
          disabled={loading || sites.length === 0}
        >
          אתר אקראי
        </Button>
      </Stack>

      {loading && (
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <CircularProgress size={24} />
          <Typography>טוען...</Typography>
        </Box>
      )}

      {!loading && error && (
        <Alert severity="error">הטעינה נכשלה</Alert>
      )}

      {!loading && !error && filteredSites.length === 0 && (
        <Alert severity="info">לא נמצאו אתרים</Alert>
      )}

      {!loading && !error && filteredSites.length > 0 && (
        <List>
          {filteredSites.map((site) => (
            <ListItemButton
              key={site.id}
              component={Link}
              to={`/sites/${site.id}`}
            >
              <ListItemText primary={site.name} secondary={site.area} />
            </ListItemButton>
          ))}
        </List>
      )}
    </Box>
  );
}