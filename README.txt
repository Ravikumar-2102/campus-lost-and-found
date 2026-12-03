CAMPUSFIND - LOST & FOUND PORTAL (SUPABASE VERSION)
===================================================

PROJECT FEATURES
- Responsive CampusFind website
- Report Lost items and Found items
- Store reports in a Supabase PostgreSQL database
- Load reports from Supabase for all visitors
- Search by item name, description, category or location
- Filter by report type and category
- View report details
- Live database connection status

FILES
- index.html          Website structure
- style.css           Responsive design
- script.js           Supabase read/insert, search and filters
- supabase-config.js  Your Supabase Project URL and public key
- supabase-setup.sql  SQL table, Row Level Security policies and grants

STEP 1 - CREATE A SUPABASE PROJECT
1. Open https://supabase.com/ and sign in.
2. Create a new project and wait until it is ready.
3. Open Project Settings -> API (or Data API, depending on dashboard layout).
4. Copy the Project URL.
5. Copy the publishable key (or legacy anon public key).
6. Do NOT copy or use the service_role/secret key in this website.

STEP 2 - CREATE THE DATABASE TABLE
1. Open your Supabase project.
2. Select SQL Editor from the left menu.
3. Click New query.
4. Open this project's supabase-setup.sql file.
5. Copy all SQL code and paste it into SQL Editor.
6. Click Run. Confirm the query completes successfully.
7. Open Table Editor and check that item_reports exists.

STEP 3 - CONNECT WEBSITE TO SUPABASE
1. Open supabase-config.js in VS Code.
2. Replace YOUR_SUPABASE_PROJECT_URL with your copied Project URL.
   Example format: https://your-project-id.supabase.co
3. Replace YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY with your publishable/anon key.
4. Save the file. Keep the values inside quotation marks.
5. Never put a service_role or secret key in this file.

STEP 4 - RUN THE PROJECT
1. Extract this ZIP file.
2. Open the CampusFind folder in VS Code.
3. Install/use the Live Server extension if needed.
4. Right-click index.html -> Open with Live Server.
5. The hero section should show: Connected to Supabase.
6. Submit a Lost or Found report.
7. Open Supabase -> Table Editor -> item_reports. Your submitted row should appear.
8. Refresh the website. The report should still appear because it is stored online.

HOW TO TEST THAT THE BACKEND IS CONNECTED
- First check the page status says "Connected to Supabase".
- Submit one test report using the form.
- Check Supabase Table Editor -> item_reports for that record.
- Refresh the webpage and verify the record loads again.
- Open the same site on another browser/device; the report should load there too.

IMPORTANT SECURITY / PRIVACY NOTES
- This starter project permits public reading and public report submission, but does
  not permit public updates or deletions. This is suitable only for a classroom demo.
- Reports and any contact text entered are visible to visitors because the demo
  allows public reading. Do not enter private phone numbers, personal addresses,
  student ID numbers, passwords or other sensitive information.
- For a real campus deployment, add Supabase Auth, moderation/admin approval,
  anti-spam controls and stricter access policies before collecting real data.
- The publishable/anon key is intended for browser use when Row Level Security is
  correctly configured. Never expose the service_role/secret key.

TROUBLESHOOTING
- "Supabase not configured": check both values in supabase-config.js and save.
- "relation item_reports does not exist": run supabase-setup.sql in SQL Editor.
- "permission denied" or RLS error: check that the SQL policies and grants ran.
- "Failed to fetch": check the Project URL, internet connection and browser console.
- If a key was pasted incorrectly, copy the publishable/anon key again from the
  Supabase dashboard and replace it in supabase-config.js.
