import axios from 'axios'

const tasksApi = () => axios.get('/api/tasks')