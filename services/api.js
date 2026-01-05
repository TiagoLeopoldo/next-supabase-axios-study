import axios from 'axios';

export const api  = axios.create({
    baseURL: 'https://joqspuhlxmvdaiahjgml.supabase.co/rest/v1/',
    headers: {
        apikey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpvcXNwdWhseG12ZGFpYWhqZ21sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc1NjU4ODYsImV4cCI6MjA4MzE0MTg4Nn0.gKky8vSSLlU8JXQnwI1pZtIJJGp02QKwwLrsBL08hPc",
        Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpvcXNwdWhseG12ZGFpYWhqZ21sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc1NjU4ODYsImV4cCI6MjA4MzE0MTg4Nn0.gKky8vSSLlU8JXQnwI1pZtIJJGp02QKwwLrsBL08hPc"
    }
})

