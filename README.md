# My Pet Health 🐾

My Pet Health is a full-stack web application designed to help pet owners maintain a comprehensive digital health diary for their animals. It simplifies the management of medical histories, medication schedules, and overall wellness tracking, ensuring that pet owners have all the critical health data organized in one place.

<video src="https://github.com/user-attachments/assets/e5f689d9-b997-4b62-b84e-417899f80e7f" controls width="600"></video>

https://github.com/user-attachments/assets/e5f689d9-b997-4b62-b84e-417899f80e7f


## 🐢 Features

- **Comprehensive Health Tracking:** Log veterinary visits, ongoing therapies, and specific medical events.
- **Symptom & Anomaly Journal:** Document physical or behavioral anomalies to provide veterinarians with precise historical context.
- **Smart Reminders:** Track and receive reminders for the purchase of supplements and essential medications.
- **Secure User Authentication:** User accounts managed via Passport.js to ensure that each owner's pet data remains private and secure.
- **Media Integration:** Upload and store medical reports, prescriptions, or pet photos using Cloudinary.
- **Data Validation:** Robust server-side validation using Joi to ensure data integrity.

## 🐈 Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB (via Mongoose)
- **Frontend:** EJS (Embedded JavaScript templates) with EJS-Mate for layout management
- **Authentication:** Passport.js (Local Strategy)
- **Cloud Storage:** Cloudinary (integrated via Multer)
- **Styling & Icons:** Bootstrap Icons

## 🐕 Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) installed
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account or a local MongoDB instance
- A [Cloudinary](https://cloudinary.com/) account

### Steps
1. **Clone the repository:**
   ```bash
   git clone https://github.com/moi24py/my-pet-health.git
   cd my-pet-health
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Variables:**
   Create a `.env` file in the root directory and add your credentials:
   ```env
   PORT=3000
   MONGODB_URI=your_mongodb_connection_string
   CLOUD_NAME=your_cloudinary_cloud_name
   CLOUD_API_KEY=your_cloudinary_api_key
   CLOUD_API_SECRET=your_cloudinary_api_secret
   SESSION_SECRET=your_session_secret_key
   ```

4. **Run the application:**
   ```bash
   npm start
   ```

## 🐦‍⬛ Project Structure

- `controllers/`: Logic for handling requests and responses.
- `models/`: Mongoose schemas for pets, users, and health records.
- `routes/`: Definition of application endpoints.
- `views/`: EJS templates for the user interface.
- `public/`: Static assets (CSS, client-side JS, images).
- `seeds/`: Scripts to populate the database with initial data for testing.
- `utils/`: Helper functions and configurations (e.g., Cloudinary config).

## License

This project is licensed under the ISC License.
