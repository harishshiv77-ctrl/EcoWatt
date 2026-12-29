# 🌿 EcoWatt – Smart Energy Monitoring and Management System

EcoWatt is a full-stack web application designed to help users understand their electricity consumption, estimate electricity bills, calculate carbon emissions, and discover ways to save energy.

The application provides a centralized dashboard to manage appliances, track estimated energy usage, monitor electricity costs, and encourage energy-efficient habits.

---

## 🌐 Live Application

- **Frontend:** [https://eco-watt-ten.vercel.app/](https://eco-watt-ten.vercel.app/)
- **Backend API:** [https://ecowatt-api-f7mq.onrender.com](https://ecowatt-api-f7mq.onrender.com)
- **GitHub Repository:** [https://github.com/harishshiv77-ctrl/EcoWatt](https://github.com/harishshiv77-ctrl/EcoWatt)

---

## ✨ Features

- User registration and login with JWT authentication.
- Appliance management (Add, Edit, Delete, ON/OFF).
- Monthly energy consumption estimation.
- Electricity bill estimation based on tariff slabs.
- Carbon footprint calculation.
- Personalized energy-saving suggestions.
- Dashboard with energy usage statistics and charts.
- User-friendly interface with navigation across application pages.

---

## 🛠️ Technologies Used

### Frontend
- React
- Vite
- JavaScript
- CSS
- Recharts
- React Router

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

### Deployment and Tools
- Git and GitHub – Version control and source code hosting.
- Vercel – Frontend deployment.
- Render – Backend deployment.
- MongoDB – Database.

---

## 🚀 Live Deployment Architecture

EcoWatt is deployed using separate frontend and backend services.

- **Frontend:** Hosted on Vercel.
- **Backend:** Hosted on Render.
- **Database:** MongoDB.
- **Communication:** The frontend communicates with the backend through API requests.

---

## 📁 Project Structure

```text
EcoWatt/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       └── pages/
│
├── server/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   └── routes/
│
└── README.md
```

---

## 💻 Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/harishshiv77-ctrl/EcoWatt.git
cd EcoWatt
```

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

### 3. Install Backend Dependencies

Open another terminal from the project root:

```bash
cd server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the example values with your own configuration.

**Important:** Never upload your `.env` file or secret credentials to GitHub.

### 5. Start the Backend

From the server folder:

```bash
npm start
```

### 6. Start the Frontend

From the client folder, open another terminal:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

---

## 📊 Project Notes

- Energy consumption is estimated using appliance power ratings and daily usage hours.
- Electricity bills are estimated using configured tariff rates.
- Carbon emissions are calculated using an illustrative emission factor.
- Dashboard usage information is based on application data and is not collected from a live electricity meter.
- Appliance ON/OFF status represents the application's recorded status, not physical control of electrical devices.

---

## 🔮 Future Enhancements

- Live electricity consumption readings.
- More accurate electricity bill prediction.
- Smart meter integration.
- Physical appliance control using compatible IoT devices.
- Carbon emission updates based on actual electricity consumption.

*These enhancements may require additional hardware, sensors, smart meters, or compatible IoT devices.*

---

## 👨‍💻 Author

**Harish**

---

## 📄 License

No license has been added to this project yet.
