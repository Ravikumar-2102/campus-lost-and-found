# CampusFind – Lost & Found Portal

## 1. Project Overview

CampusFind is a web-based Lost and Found Portal designed for college campuses. It helps students report lost belongings, share found items, and connect with the rightful owners.

The platform provides a simple and user-friendly interface where students can publish reports and browse recently reported items.

### Project Live Link

https://ravikumar-2102.github.io/campus-lost-and-found/

## 2. Objectives

- Provide a centralized platform for lost and found items.
- Help students recover their lost belongings.
- Allow students to report items they have found.
- Make searching for items easier using search and filters.
- Store reports securely in a Supabase database with Row Level Security.

## 3. Technologies Used

**Frontend**
- HTML5
- CSS3
- JavaScript

**Backend / Database**
- Supabase
- Supabase PostgreSQL Database
- Supabase JavaScript Client

**Development Tools**
- Visual Studio Code
- Web Browser
- Supabase Dashboard
- Git and GitHub

## 4. Main Features

### 1. Lost Item Reporting
Students can submit reports about items they have lost.

### 2. Found Item Reporting
Students can publish information about items they have found.

### 3. Browse Reports
Users can view recently submitted lost and found reports.

### 4. Search Functionality
Users can search reports by item name, description, location, or category.

### 5. Category Filtering
Reports can be filtered into categories:
- Electronics
- Books & Notes
- Accessories
- Cards & IDs
- Clothing
- Other

### 6. Report Details
Users can view additional information about an item, including its description, location, date, reporter name, and optional contact information.

### 7. Live Database Connection
Supabase stores submitted reports. Reports can be retrieved again when the website is refreshed or opened on another device.

### 8. Dashboard Statistics
The website displays:
- Total Reports
- Lost Items
- Found Items
- Community Access

## 5. Project Folder Structure

```text
CampusFind/
│
├── index.html
├── style.css
├── script.js
├── supabase-config.js
├── supabase-setup.sql
└── README.md
```

## 6. Database Configuration

This project uses Supabase as its database.

The main database table is:

`item_reports`

It contains the following fields:

| Field | Description |
|---|---|
| id | Unique report ID |
| type | Lost or Found |
| category | Item category |
| name | Item name |
| description | Item description |
| location | Lost or found location |
| item_date | Date of the incident |
| reporter_name | Reporter's name |
| contact | Optional contact information |
| created_at | Report creation time |

## 7. Installation and Setup

### Step 1: Download the Project

Download and extract the CampusFind ZIP file.

Open the extracted folder in Visual Studio Code.

### Step 2: Create a Supabase Project

1. Visit https://supabase.com
2. Create an account or sign in.
3. Create a new project.
4. Open Project Settings.
5. Navigate to API or Data API.
6. Copy your Project URL and publishable/anon key.

### Step 3: Configure Supabase

Open `supabase-config.js`.

Replace the placeholder values:

```javascript
window.SUPABASE_URL = "YOUR_SUPABASE_PROJECT_URL";
window.SUPABASE_ANON_KEY = "YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY";
```

Save the file.

Use only the publishable/anon key in browser code. Never expose your service_role or secret key.

### Step 4: Create the Database Table

1. Open your Supabase Dashboard.
2. Select SQL Editor.
3. Open a new query.
4. Copy the contents of `supabase-setup.sql`.
5. Run the SQL script.

This creates the `item_reports` table and configures the database access policies.

### Step 5: Run the Website

Open `index.html` in your browser or use the VS Code Live Server extension.

### Step 6: Test the Application

1. Check whether the website displays "Connected to Supabase".
2. Submit a test lost or found report.
3. Open Supabase Table Editor.
4. Select the `item_reports` table.
5. Verify that the submitted report appears.
6. Refresh the website and check that the report loads again.

## 8. Security and Privacy

- Supabase Row Level Security (RLS) is enabled.
- Public users can read reports and submit new reports.
- Public update and delete permissions are not granted by the provided SQL script.
- The Supabase service_role key must never be exposed in frontend code.
- Avoid entering private phone numbers, student ID numbers, passwords, or personal addresses.

**Note:** This project is configured as a classroom demonstration. A real campus deployment should include authentication, report moderation, anti-spam controls, and stricter access policies.

## 9. Future Enhancements

- Student login and registration.
- Admin dashboard for managing reports.
- Image uploads for lost and found items.
- Email notifications.
- Report approval and moderation.
- Improved contact and communication system.
- Mobile-friendly enhancements.

## 10. Conclusion

CampusFind provides a simple digital solution for managing lost and found belongings within a college campus. By connecting students through a centralized web platform and using Supabase for database storage, it makes reporting, searching, and recovering lost items easier.

**Project Name:** CampusFind – Lost & Found Portal

**Project Type:** Web Application

**Category:** College Campus Management / Open Innovation
