# Test that the database can be rebuilt

This test builds the database from `supabase/migrations/` on your own computer,
starting from nothing. Run it after adding or changing a migration.

It only touches containers on your computer, never the hosted project. To keep
it that way, do not add `--remote` to any command and do not run
`supabase link`.

## Before you start

1. Open **Docker Desktop** and wait until it says it is running.
2. Open a PowerShell terminal in the project's root folder.

The first run downloads the Supabase tool and its images, so it takes a few
minutes. If `npx` asks to install the package, answer `y`.

## Steps

1. Start an empty local database:

   ```powershell
   npx supabase@3.8.0 start -x "logflare,vector,edge-runtime,imgproxy,mailpit"
   ```

2. Run the migrations:

   ```powershell
   npx supabase@3.8.0 migration up
   ```

   **This stops with an error**, `expected five demo seller accounts`. That is
   correct: the accounts are not part of the migrations.

3. Create the five demo accounts, on your computer only:

   ```powershell
   npx supabase@3.8.0 db query --file supabase/local/create-demo-accounts.sql
   ```

4. Run the remaining migrations:

   ```powershell
   npx supabase@3.8.0 migration up
   ```

   It should end with `Migrations applied`.

5. Open <http://127.0.0.1:54323> and look at the tables. You should see:

   - 9 categories, with `Books` third (`position` 3)
   - 30 listings
   - 30 listing images

   The image files themselves are not there. Only their database rows are.

6. Shut it down and delete the local data, so the next run starts empty:

   ```powershell
   npx supabase@3.8.0 stop --no-backup
   ```

## If something goes wrong

- **An error about Docker:** check that Docker Desktop is running.
- **Step 2 applies nothing, or the tables already have data:** an earlier run was
  left behind. Run step 6, then start again from step 1.
- **A different error in step 2 or 4:** a migration file has a problem. The
  message names the file.

## Setting up a new hosted project

The migrations cover structure and seed data only. This has not been tried on a
hosted project. You would also need to do these by hand:

- **Before** applying the files, turn off automatic exposure of new tables in
  the Data API settings. Otherwise visitors and users get more permissions than
  on the current project.
- Create the five demo accounts when the seller migration stops. The local SQL
  script is for your computer only.
- Upload `seed/image001.webp` to the `listing-images` bucket.
- Set the Auth settings and the environment variables.
