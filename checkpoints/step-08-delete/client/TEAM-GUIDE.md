# Campus Book Store · Team guide

How we work together on the front end. Read before you open a pull request.

| Who | Owns |
|---|---|
| Maya (UI team) | `Header.jsx`, `StatsBar.jsx` |
| Leo (Forms team) | `AddBookForm.jsx` |
| Priya (Lists team) | `BookList.jsx`, `BookCard.jsx` |
| Sam (UX team) | `FilterBar.jsx`, `StatusMessage.jsx` |
| Integration Lead | `App.jsx`, `api.jsx` |
| Back-end team | `book-api/` (the Book Store API) |

## The seven rules

1. **Do not edit a teammate's component.** Use it as its CONTRACT says. If the contract
   does not fit, adapt in `App.jsx` or ask the owner to change it.
2. **One home for shared data.** Data that two components need lives in their closest
   common parent. For us that is `App.jsx`.
3. **Data down, events up.** Data goes down as props. Things that happen come back up as
   callback props named `onSomething`. The functions in App are named `handleSomething`.
4. **Only `api.jsx` talks to the server.** Components never call `fetch`.
5. **Do not store what you can work out.** Counts, filtered lists and totals are computed
   from state on every render, not kept in their own state.
6. **The server has the last word.** Change the screen after the API says OK, and keep
   what it sends back (for example the new `_id`).
7. **Every item in a list has a `key`**, and we use the database id: `key={book._id}`.
