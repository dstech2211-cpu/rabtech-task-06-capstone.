# FlowBoard application architecture

```text
                 USER
                  |
                  v
        index.html (UI / DOM)
          |               |
          v               v
     style.css         script.js
  layout + themes   application logic
                          |
            +-------------+--------------+
            |             |              |
            v             v              v
        Auth demo       Task CRUD     Search / filters
            |             |              |
            +-------------+--------------+
                          |
                          v
                 Browser localStorage
               (tasks / demo user / theme)
```

## Data flow
1. The user enters demo profile details on the sign-in screen.
2. JavaScript stores the demo profile in browser local storage and displays the dashboard.
3. Task form input is validated and converted into a task object.
4. CRUD operations update the in-memory task array and persist it to local storage.
5. The render function calculates dashboard metrics and rebuilds the visible task list.
6. Search, priority, status and sorting controls change which tasks are rendered.

## Production upgrade path
Replace simulated authentication and local storage with a backend service and database. Add server-side input validation, password hashing through a trusted auth provider, per-user authorization, secure session handling, backups and automated tests before using real user accounts or sensitive data.
