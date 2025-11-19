require("dotenv").config()
const express = require("express")
const axios = require("axios")
const cors = require("cors")

const app = express()
app.use(cors())

const port = 8080
app.listen(port, () => console.log(`Backend rodando na porta ${port}`))

app.get("/nasa/apod", async (req, res) => {
  try {
    // Foto do dia
    const response = await axios.get("https://api.nasa.gov/planetary/apod", {
      params: {
        api_key: process.env.NASA_KEY
      }
    })

    if (response.data.media_type != "image") {
      return res.status(422).json({ error: "Foto do dia não é uma imagem." })
    }

    res.json(response.data)
  } catch (err) {
    console.error("Erro ao buscar a foto do dia", err)
    res.status(500).json({ error: "Erro ao buscar a foto do dia." })
  }
})

app.get("/nasa/search", async (req, res) => {
  try {
    const { query, year } = req.query
    if (!query || !year) {
      return res.status(400).json({ error: "Parâmetros inválidos ou faltando." })
    }

    const response = await axios.get("https://images-api.nasa.gov/search", {
      params: {
        q: query,
        year_start: year,
        year_end: year,
        media_type: "image"
      }
    })

    // Pega apenas as informações de "items"
    const items = response.data.collection.items

    // Cria um novo dicionário filtrado apenas com as informações relevantes
    const photos = items
      .filter(item => item.links && item.links[0]?.href)
      .slice(0, 10) // Pega os 10 primeiros resultados
      .map(item => ({ //Pega o primeiro elemento de cada resultado
        title: item.data[0].title,
        date: item.data[0].date_created,
        url: item.links[0].href
      }))

    res.json({ photos })

  } catch (err) {
    console.error("Erro ao buscar fotos", err)
    res.status(500).json({ error: "Erro ao buscar fotos." })
  }
})
