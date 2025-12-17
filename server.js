const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3000;

// middleware для JSON
app.use(express.json());

// ТЕСТОВЫЕ РОУТЫ
app.get('/', (req, res) => {
  res.send('Server is running');
});

app.get('/hello', (req, res) => {
  res.json({ message: 'Hello from server!' });
});

app.get('/time', (req, res) => {
  res.json({ time: new Date() });
});

app.get('/status', (req, res) => {
  res.status(200).send('OK');
});

// ===== CAKES API =====

// GET /cakes — получить все торты
app.get('/cakes', (req, res) => {
  const data = fs.readFileSync('data.json', 'utf-8');
  const jsonData = JSON.parse(data);
  res.json(jsonData.cakes);
});

// POST /cakes — добавить новый торт
app.post('/cakes', (req, res) => {
  const data = fs.readFileSync('data.json', 'utf-8');
  const jsonData = JSON.parse(data);

  const newCake = {
    id: Date.now(),
    name: req.body.name,
    description: req.body.description || "",
    price: req.body.price || 0
  };

  jsonData.cakes.push(newCake);

  fs.writeFileSync('data.json', JSON.stringify(jsonData, null, 2));

  res.status(201).json(newCake);
});

// PUT /cakes/:id — обновить торт
app.put('/cakes/:id', (req, res) => {
  const data = fs.readFileSync('data.json', 'utf-8');
  const jsonData = JSON.parse(data);

  const cakeId = Number(req.params.id);
  const cake = jsonData.cakes.find(c => c.id === cakeId);

  if (!cake) {
    return res.status(404).json({ message: 'Cake not found' });
  }

  cake.name = req.body.name || cake.name;
  cake.description = req.body.description || cake.description;
  cake.price = req.body.price || cake.price;

  fs.writeFileSync('data.json', JSON.stringify(jsonData, null, 2));

  res.json(cake);
});

// DELETE /cakes/:id — удалить торт
app.delete('/cakes/:id', (req, res) => {
  const data = fs.readFileSync('data.json', 'utf-8');
  const jsonData = JSON.parse(data);

  const cakeId = Number(req.params.id);
  const index = jsonData.cakes.findIndex(c => c.id === cakeId);

  if (index === -1) {
    return res.status(404).json({ message: 'Cake not found' });
  }

  jsonData.cakes.splice(index, 1);
  fs.writeFileSync('data.json', JSON.stringify(jsonData, null, 2));

  res.json({ success: true });
});

// запуск сервера
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
