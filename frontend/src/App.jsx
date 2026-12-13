import { useState } from 'react';

const baseApi = 'http://localhost:3000/api/car';

function App() {
  const [form, setForm] = useState({
    brand: '',
    year: '',
    price: ''
  });
  const [message, setMessage] = useState('');

  function handleChange(field, value) {
    setForm(previous => ({
      ...previous,
      [field]: value
    }));
  }

  async function handleCarForm(event) {
    event.preventDefault();
    setMessage('');

    const car = {
      brand: form.brand.trim(),
      year: Number(form.year),
      price: Number(form.price)
    };

    try {
      const response = await fetch(`${baseApi}/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(car)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to create car');
      }

      console.log('Created car:', data);
      setMessage('Car created successfully.');

      setForm({
        brand: '',
        year: '',
        price: ''
      });
    } catch (error) {
      console.error('Create car error:', error);
      setMessage(error.message);
    }
  }

  return (
    <main className="app">
      <h1>MERN Practice</h1>
      <p>React frontend is ready.</p>

      <form onSubmit={handleCarForm}>
        <input
          type="text"
          placeholder="Brand"
          value={form.brand}
          onChange={event => handleChange('brand', event.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Year"
          value={form.year}
          onChange={event => handleChange('year', event.target.value)}
          min="1886"
          required
        />

        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={event => handleChange('price', event.target.value)}
          min="0"
          required
        />

        <button type="submit">Create</button>
      </form>

      {message && <p>{message}</p>}
    </main>
  );
}

export default App;
