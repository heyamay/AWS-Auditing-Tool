const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const DB_PATH = path.join(__dirname, 'data', 'db.json');

app.use(cors());
app.use(bodyParser.json());

// Helper function to read data from db.json
const readData = () => {
  const rawData = fs.readFileSync(DB_PATH);
  return JSON.parse(rawData);
};

// Helper function to write data to db.json
const writeData = (data) => {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
};

// --- API Endpoints ---

// Get all data
app.get('/api/data', (req, res) => {
  const data = readData();
  res.json(data);
});

// --- Client Management ---
app.post('/api/clients', (req, res) => {
  const data = readData();
  const newClient = { id: Date.now(), ...req.body };
  data.clients.push(newClient);
  writeData(data);
  res.status(201).json(newClient);
});

app.delete('/api/clients/:id', (req, res) => {
    const data = readData();
    data.clients = data.clients.filter(c => c.id !== parseInt(req.params.id));
    writeData(data);
    res.status(204).send();
});


// --- Environment Management ---
app.post('/api/environments', (req, res) => {
    const data = readData();
    const newEnv = { id: Date.now(), ...req.body };
    data.environments.push(newEnv);
    writeData(data);
    res.status(201).json(newEnv);
});

app.delete('/api/environments/:id', (req, res) => {
    const data = readData();
    data.environments = data.environments.filter(e => e.id !== parseInt(req.params.id));
    writeData(data);
    res.status(204).send();
});


// --- Service Management ---
app.post('/api/services', (req, res) => {
    const data = readData();
    const newService = { id: Date.now(), best_practices: [], ...req.body };
    data.services.push(newService);
    writeData(data);
    res.status(201).json(newService);
});

app.delete('/api/services/:id', (req, res) => {
    const data = readData();
    data.services = data.services.filter(s => s.id !== parseInt(req.params.id));
    writeData(data);
    res.status(204).send();
});

// --- Best Practice Management ---
app.post('/api/services/:serviceId/best_practices', (req, res) => {
    const data = readData();
    const service = data.services.find(s => s.id === parseInt(req.params.serviceId));
    if (service) {
        const newBestPractice = { id: Date.now(), checked: false, ...req.body };
        service.best_practices.push(newBestPractice);
        writeData(data);
        res.status(201).json(newBestPractice);
    } else {
        res.status(404).send('Service not found');
    }
});

app.delete('/api/services/:serviceId/best_practices/:id', (req, res) => {
    const data = readData();
    const service = data.services.find(s => s.id === parseInt(req.params.serviceId));
    if (service) {
        service.best_practices = service.best_practices.filter(bp => bp.id !== parseInt(req.params.id));
        writeData(data);
        res.status(204).send();
    } else {
        res.status(404).send('Service not found');
    }
});


// --- Logging and Monitoring Management ---
app.post('/api/logging_monitoring', (req, res) => {
    const data = readData();
    const newLoggingMonitoring = { id: Date.now(), checked: false, ...req.body };
    data.logging_monitoring.push(newLoggingMonitoring);
    writeData(data);
    res.status(201).json(newLoggingMonitoring);
});

app.delete('/api/logging_monitoring/:id', (req, res) => {
    const data = readData();
    data.logging_monitoring = data.logging_monitoring.filter(lm => lm.id !== parseInt(req.params.id));
    writeData(data);
    res.status(204).send();
});


// --- Audit Trail ---
app.post('/api/audit', (req, res) => {
  const data = readData();
  const { clientId, environmentId, serviceId, bestPracticeId, checked } = req.body;

  // Find the service and best practice
  const service = data.services.find(s => s.id === serviceId);
  if (service) {
    const bestPractice = service.best_practices.find(bp => bp.id === bestPracticeId);
    if (bestPractice) {
      bestPractice.checked = checked;
    }
  }

  // Update logging and monitoring
  const loggingMonitoring = data.logging_monitoring.find(lm => lm.id === bestPracticeId);
  if(loggingMonitoring) {
    loggingMonitoring.checked = checked;
  }


  // Add to audit trail
  const auditEntry = {
    id: Date.now(),
    timestamp: new Date().toISOString(),
    ...req.body
  };
  data.audit_trail.push(auditEntry);

  writeData(data);
  res.status(201).json(auditEntry);
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});