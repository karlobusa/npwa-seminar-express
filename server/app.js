const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const Vino = require('./models/Vino')

const app = express()
app.use(cors())

app.get('/vrste', async (req, res) => {
  const vina = await Vino.find().lean()
  const vrste = []

  for (const vino of vina) {
    const vrstaVecDodana = vrste.some((vrsta) => vrsta.id === vino.vrsta)

    if (!vrstaVecDodana) {
      vrste.push({
        id: vino.vrsta,
        naziv: vino.vrstaNaziv
      })
    }
  }

  res.json(vrste)
})

app.get('/sorte', async (req, res) => {
  const vina = await Vino.find().lean()
  const sorte = []

  for (const vino of vina) {
    const vecDodano = sorte.some((sorta) => sorta.id === vino.sorta)

    if (!vecDodano) {
      sorte.push({
        id: vino.sorta,
        naziv: vino.sortaNaziv
      })
    }
  }

  res.json(sorte)
})

app.get('/vrste/:vrsta/sorte', async (req, res) => {
  const odabranaVina = await Vino.find({ vrsta: req.params.vrsta }).lean()
  const sorte = []

  for (const vino of odabranaVina) {
    const vecDodano = sorte.some((sorta) => sorta.id === vino.sorta)

    if (!vecDodano) {
      sorte.push({
        id: vino.sorta,
        naziv: vino.sortaNaziv
      })
    }
  }

  res.json(sorte)
})

app.get('/vina', async (req, res) => {
  const vina = await Vino.find().lean()
  res.json(vina)
})

mongoose.connect('mongodb://127.0.0.1:27017/npwa', { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log('MongoDB baza npwa je povezana')
    app.listen(3001, '127.0.0.1', () => {
      console.log('API za vina radi na http://127.0.0.1:3001')
    })
  })
  .catch((greska) => {
    console.error('Povezivanje s MongoDB-om nije uspjelo:', greska.message)
    process.exitCode = 1
  })
