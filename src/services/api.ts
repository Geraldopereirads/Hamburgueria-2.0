import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://hamburgueria-kenzie-v2-9391178150.us-east1.run.app',
  timeout: 6000,
});
