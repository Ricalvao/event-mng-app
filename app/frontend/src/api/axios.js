import axios from 'axios';

const memberApi = axios.create({
  baseURL: process.env.REACT_APP_MEMBER_SERVICE_URL,
});

const eventApi = axios.create({
  baseURL: process.env.REACT_APP_EVENT_SERVICE_URL,
});

const answerApi = axios.create({
  baseURL: process.env.REACT_APP_ANSWER_SERVICE_URL,
});

export { memberApi, eventApi, answerApi };
