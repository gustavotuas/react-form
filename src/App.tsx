import React from 'react';
import './App.css';
import {
  Card,
  CardContent,
  Box,
  Stack,
  TextField,
  Typography,
  Button,
} from '@mui/material';
import useFetch from './hooks/useFetch';

function App() {
  const { success, setSuccess, sendData, form, setForm, errors, valid } = useFetch();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setSuccess('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid()) return;
    sendData();
  };

  return (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(to bottom right, #f0f4ff, #dce4ff)',
      }}
    >
      <Card sx={{ width: 400, boxShadow: 4, borderRadius: 3 }}>
        <CardContent>
          <Typography variant="h5" align="center" gutterBottom>
            Form Person
          </Typography>

          <form onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField
                label="Name"
                name="name"
                variant="outlined"
                value={form.name}
                onChange={handleChange}
                error={!!errors.name}
                helperText={errors.name}
                fullWidth
              />

              <TextField
                label="Last Name"
                name="lastName"
                variant="outlined"
                value={form.lastName}
                onChange={handleChange}
                error={!!errors.lastName}
                helperText={errors.lastName}
                fullWidth
              />

              <TextField
                label="Age"
                name="age"
                variant="outlined"
                value={form.age}
                onChange={handleChange}
                error={!!errors.age}
                helperText={errors.age}
                fullWidth
              />

              <Button
                type="submit"
                variant="contained"
                sx={{
                  mt: 1,
                  bgcolor: '#3f51b5',
                  '&:hover': { bgcolor: '#2c3e9e' },
                }}
              >
                Save
              </Button>

              {success && (
                <Typography
                  align="center"
                  sx={{
                    color:
                      success === 'Data sent successfully'
                        ? 'green'
                        : 'error.main',
                    fontWeight: 600,
                  }}
                >
                  {success}
                </Typography>
              )}
            </Stack>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
}

export default App;
