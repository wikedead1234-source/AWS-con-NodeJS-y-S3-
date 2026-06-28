import { config } from 'dotenv'; // 1. Corregido 'conifg' a 'config' y agregadas las comillas a 'dotenv'

config(); // 2. Ejecutamos la función correctamente

// 3. Corregido BUKCET a BUCKET (Asegúrate de que en tu archivo .env también diga AWS_BUCKET_NAME)
export const AWS_BUCKET_NAME = process.env.AWS_BUCKET_NAME;  
export const AWS_BUCKET_REGION = process.env.AWS_BUCKET_REGION;
export const AWS_PUBLIC_KEY = process.env.AWS_PUBLIC_KEY;
export const AWS_SECRET_KEY = process.env.AWS_SECRET_KEY;
