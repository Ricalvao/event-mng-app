const express = require('express');
require('dotenv').config();
const app = express();

app.use(express.json());

const cors = require('cors');
app.use(cors());

const answerRoutes = require('./routes/answers');
const healthRoutes = require('./routes/health');
app.use('/answers', answerRoutes);
app.use('/health', healthRoutes);

const PORT = process.env.PORT || 3003;

app.listen(PORT, () => {
  console.log(`Answer service running on port ${PORT}`);
});