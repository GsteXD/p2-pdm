require("dotenv").config()
const express = require("express")
const axios = require("axios")
const cors = require("cors")

const app = express()
app.use(cors())

app.get("/nasa/apod", async (req, res) => {
  try {
    // Foto do dia
    const response = await axios.get("https://api.nasa.gov/planetary/apod", {
      params: {
        api_key: process.env.NASA_KEY
      }
    })

    res.json(response.data)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: "Erro ao buscar dados da NASA" })
  }
})

const port = 8080
app.listen(port, () => console.log(`Backend rodando na porta ${port}`))
