const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Data file path
const DATA_FILE = path.join(__dirname, 'data', 'responses.json');

// Ensure data directory exists
const dataDir = path.dirname(DATA_FILE);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize responses file if it doesn't exist
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
}

// Helper function to read responses
function readResponses() {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

// Helper function to write responses
function writeResponses(responses) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(responses, null, 2));
}

// API endpoint to save a response
app.post('/api/responses', (req, res) => {
  try {
    const response = req.body;
    
    // Add timestamp
    response.timestamp = new Date().toISOString();
    
    // Read existing responses
    const responses = readResponses();
    
    // Add new response
    responses.push(response);
    
    // Save responses
    writeResponses(responses);
    
    res.status(201).json({ 
      success: true, 
      message: 'Response saved successfully',
      id: responses.length - 1
    });
  } catch (error) {
    console.error('Error saving response:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error saving response',
      error: error.message 
    });
  }
});

// API endpoint to get all responses
app.get('/api/responses', (req, res) => {
  try {
    const responses = readResponses();
    res.json({ 
      success: true, 
      responses 
    });
  } catch (error) {
    console.error('Error reading responses:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error reading responses',
      error: error.message 
    });
  }
});

// API endpoint to get form configuration
app.get('/api/form-config', (req, res) => {
  try {
    const configPath = path.join(__dirname, 'form-config.json');
    const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    res.json({ 
      success: true, 
      config 
    });
  } catch (error) {
    console.error('Error reading form config:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error reading form config',
      error: error.message 
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

