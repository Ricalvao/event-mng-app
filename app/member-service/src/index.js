require('dotenv').config();
const express = require('express');
const app = express();

const memberRoutes = require('./routes/members');
const healthRoutes = require('./routes/health');
const cors = require('cors');
app.use(cors());

app.use(express.json());
app.use('/members', memberRoutes);
app.use('/health', healthRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Member service running on port ${PORT}`);
});
