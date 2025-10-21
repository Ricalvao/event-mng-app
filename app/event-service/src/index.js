const express = require('express');
require('dotenv').config();
const app = express();

app.use(express.json());

const cors = require('cors');
app.use(cors());

const eventRoutes = require('./routes/events');
const healthRoutes = require('./routes/health');
app.use('/events', eventRoutes);
app.use('/health', healthRoutes);

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
  console.log(`Event service running on port ${PORT}`);
});