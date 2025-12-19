import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { AppBar, Toolbar, Button, Container, Box, Switch, FormControlLabel } from "@mui/material";
import { useThemeStore } from "../../components/ThemeProviderRoot";

const Layout = () => {
  const { mode, toggleTheme } = useThemeStore();

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Box sx={{ flexGrow: 1 }} />

          <Button color="inherit" component={Link} to="/lab1">Lab 1</Button>
          <Button color="inherit" component={Link} to="/lab2">Lab 2</Button>
          <Button color="inherit" component={Link} to="/lab3">Address Book</Button>
          <Button color="inherit" component={Link} to="/todo-list">Todo List</Button>

          <FormControlLabel
            sx={{ ml: 2 }}
            control={
              <Switch
                checked={mode === 'dark'}
                onChange={toggleTheme}
              />
            }
            label={mode === 'dark' ? 'Dark' : 'Light'}
          />
        </Toolbar>
      </AppBar>

      <Container sx={{ marginTop: 4, paddingBottom: 4 }}>
        <Outlet />
      </Container>
    </>
  );
};

export default Layout;
