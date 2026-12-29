\# 🌿 EcoWatt – Smart Energy Monitoring and Management System



EcoWatt is a web-based energy monitoring and management application designed to help users understand electricity consumption, estimate electricity bills, monitor carbon emissions, and discover ways to save energy.



\## ✨ Features



\- User registration and login

\- Appliance management (Add, Edit, Delete, ON/OFF)

\- Monthly energy consumption tracking

\- Electricity bill estimation

\- Carbon footprint calculation

\- Personalized energy-saving suggestions

\- Dashboard with energy usage statistics and charts



\## 🛠️ Technologies Used



\### Frontend

\- React

\- Vite

\- JavaScript

\- CSS

\- Recharts

\- React Router



\### Backend

\- Node.js

\- Express.js

\- MongoDB

\- Mongoose

\- JWT Authentication



\## 📁 Project Structure



```text

EcoWatt/

├── client/

│   ├── public/

│   └── src/

│       ├── components/

│       └── pages/

├── server/

│   ├── config/

│   ├── middleware/

│   ├── models/

│   └── routes/

└── README.md

```



\## 🚀 Installation and Setup



\### 1. Clone the repository



```bash

git clone https://github.com/harishshiv77-ctrl/EcoWatt.git

cd EcoWatt

```



\### 2. Install frontend dependencies



```bash

cd client

npm install

```



\### 3. Install backend dependencies



Open another terminal from the project root:



```bash

cd server

npm install

```



\### 4. Configure environment variables



Create a `.env` file inside the `server` folder:



```env

PORT=5000

MONGO\_URI=your\_mongodb\_connection\_string

JWT\_SECRET=your\_secret\_key

```



Replace the example values with your own configuration. Never upload your `.env` file to GitHub.



\### 5. Start the backend



From the server folder:



```bash

npm start

```



\### 6. Start the frontend



From the client folder, in another terminal:



```bash

npm run dev

```



Open the local URL displayed by Vite in your browser.



\## 📊 Project Notes



\- Energy consumption figures are calculated from registered appliance details.

\- Electricity tariff rates are illustrative and may need adjustment to match the applicable electricity provider.

\- Carbon emission calculations use an illustrative emission factor.

\- Dashboard weekly usage data is illustrative, not live meter data.



\## 👨‍💻 Author



\*\*Harish\*\*



\## 📄 License



No license has been added to this project yet.

