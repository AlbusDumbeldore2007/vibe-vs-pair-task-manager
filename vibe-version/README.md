# Simple Task Manager

Build a simple single-page Task Manager application according to this exact specification.

Required features only:

1. Add a task:

- Provide a text input for a task title.

- Provide an "Add" button.

- Pressing Enter should also add the task.

- The newly added task must appear in the task list.

2. Mark complete:

- Clicking a task must toggle it between active and completed.

- Completed tasks must be visually distinct, such as with a strikethrough or muted text.

3. Filter:

- Provide exactly three filter buttons: All, Active, and Completed.

- All displays every task.

- Active displays only incomplete tasks.

- Completed displays only completed tasks.

4. Task count:

- Display a line at the bottom showing "X tasks remaining".

- The number must update dynamically when tasks are added or completed.

UI requirements:

- Clean and functional interface.

- Header containing the app title "Task Manager".

- Input area with the task input and "Add" button.

- Task list below the input.

- Filter buttons above or below the task list.

- Task count at the very bottom.

Technical constraints:

- Single-page application.

- No routing.

- No authentication.

- No backend.

- No database.

- No API calls.

- No persistence; tasks may reset when the page is refreshed.

- Do not add any extra features.

- Do not remove any required features.

- Keep the implementation simple.

- The application must run without errors.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/a1639fd1-faae-46ea-90ba-8263bdcd32df).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
