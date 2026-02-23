import React from 'react'
import { Container, TextField, Typography,Box, FormControl, InputLabel, Select, MenuItem, Button, CircularProgress } from '@mui/material'
import './App.css'
import { useState } from 'react'
import axios from 'axios'

function App() {
  const [emailContent, setEmailContent] = useState('');
  const [tone , setTone] = useState('');
  const [Loading, setLoading] = useState(false);
  const [generatedReply, setGeneratedReply] = useState(''); 
  const handleSubmit = async () =>{
    setLoading(true);
    try{
      const response = await axios.post(
        "https://smart-email-assistant-2-up92.onrender.com/api/email/generate",
        {
          emailContent,
          tone
        }
      );
      setGeneratedReply(typeof response.data === 'string' ? 
        response.data : JSON.stringify(response.data)
      );
    } catch (error) {
      console.error("Error generating email reply:", error);
      setGeneratedReply("Failed to generate email reply. Please try again.");
    }
    finally{
      setLoading(false);
    }
  };
  
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>

      <Typography variant="h3" component="h1" gutterBottom>
        welcome to Email Writer!
      </Typography>

      <Box sx={{ mx: 3 }}>
        <TextField
        fullWidth
        multiline
        rows={6}
        variant='outlined'
        label="Original Email Content"
        value={emailContent || ''}
        onChange={(e) => setEmailContent(e.target.value)}
        sx={{ mb: 2 }}
        />

        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel >Tone(Optional)</InputLabel>
          <Select
  
            value={tone || ''}
            label="Tone (Optional)"
            onChange={(e) => setTone(e.target.value)}
          >
            <MenuItem value="">None</MenuItem>
            <MenuItem value="professional">Professional</MenuItem>
            <MenuItem value="casual">Casual</MenuItem>
            <MenuItem value="friendly">Friendly</MenuItem>
          </Select>
        </FormControl>

        <Button 
        sx={{ mb: 2 }}
        variant='contained' 
          onClick={handleSubmit}
          disabled={!emailContent || Loading}>
          {Loading ? <CircularProgress size={24}/> : 'Generate Reply'}

        </Button>
      </Box>

      <Box sx={{ mx: 3 }}>
        <TextField
        fullWidth
        multiline
        rows={6}
        variant='outlined'
         label="Generated Reply"
        value={generatedReply || ''}
        inputProps={{ readOnly: true }}
        sx={{ mb: 2 }}
        />

        <Button 
        variant='outlined'
        onClick={() => navigator.clipboard.writeText(generatedReply)}>
          Copy to CLipboard
        </Button>

      </Box>

    </Container>
  )
}

export default App
