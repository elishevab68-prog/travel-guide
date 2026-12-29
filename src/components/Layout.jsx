import { NavLink, Outlet } from "react-router";
import { AppBar, Toolbar, Button, Container } from "@mui/material";

const linkStyle = ({ isActive }) => ({
  color: "inherit",
  fontWeight: isActive ? "bold" : "normal",
  borderBottom: isActive ? "2px solid white" : "none",
  borderRadius: 0,
});

export default function Layout() {
  return (
    <>
      <AppBar position="static">
        <Toolbar sx={{ gap: 2 }}>
          <Button component={NavLink} to="/" end style={linkStyle}>
            בית
          </Button>
          <Button component={NavLink} to="/sites" style={linkStyle}>
            אתרים
          </Button>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4 }}>
        <Outlet />
      </Container>
    </>
  );
}