# AGENTS.md

## Project Overview
Build a CRM (Customer Relationship Management) application using:

- Frontend: React.js
- Backend: Node.js + Express.js
- Database: MongoDB with Mongoose

The project is also a learning project. Keep the implementation readable, practical, and easy for a MERN developer with 1–2 years of experience to understand and explain in an interview.

## Most Important Coding Principle

Optimize for:

**Readable + Simple + Working + Consistent + Easy to Explain**

Do not optimize for unnecessary enterprise architecture or clever code.

---

## Frontend Coding Rules

### General
- Write simple and beginner-friendly React.js code.
- Do not over-engineer the solution.
- Prefer readable code over short or clever code.
- Use the existing project structure.
- Do not introduce new libraries unless requested or genuinely required.
- Do not change existing routes, APIs, or folder structure unnecessarily.
- Use a component-based folder structure.
- Before writing code, inspect the existing project and nearby files.

### React
- Use functional components.
- Use React hooks such as `useState`, `useEffect`, and `useContext` when required.
- Keep components simple.
- Avoid unnecessary custom hooks and abstractions.
- Use `map()` to render lists.
- Use normal conditional rendering.
- Create reusable components only when they improve readability or avoid meaningful duplication.

### API Calls
- Use `async/await`.
- Keep API calls easy to understand.
- Handle loading and error states.
- Do not create a complex API service architecture unless requested.

Preferred example:

```jsx
const fetchUsers = async () => {
  try {
    setLoading(true);

    const response = await axios.get("/api/users");
    setUsers(response.data.users);
  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
  }
};
```

### State Management
- Prefer local state when possible.
- Use Redux Toolkit only when state genuinely needs to be shared across multiple components or application sections.
- Do not create Redux slices for simple local component state.

### Styling
- Follow the styling approach already used in the project.
- Keep CSS or Tailwind classes readable.
- Do not create complicated styling systems.

### Frontend Code Style
- Use clear variable and function names.
- Prefer straightforward code.
- Avoid unnecessary design patterns.
- Avoid unnecessary TypeScript generics if TypeScript is introduced.
- Avoid deeply nested functions.
- Add comments only when they help explain something non-obvious.

### Example Component Style

```jsx
const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);

  const fetchEmployees = async () => {
    try {
      const response = await axios.get("/api/employees");
      setEmployees(response.data.employees);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div>
      {employees.map((employee) => (
        <div key={employee._id}>
          {employee.name}
        </div>
      ))}
    </div>
  );
};

export default EmployeeList;
```

---

## Backend Coding Rules

### Backend Structure

Use this simple Express + MongoDB structure:

```text
server/
  controllers/
  models/
  routes/
  middleware/
  config/
  utils/
  server.js
```

Keep the request flow easy to follow:

**Route → Middleware → Controller → Model → Response**

Do not add folders or layers without a clear need.

### Controllers
- Use straightforward controller functions.
- Use `async/await`.
- Keep database operations and response handling easy to follow.
- Do not create service classes, repository classes, factories, or complex architecture unless explicitly requested.

Preferred controller style:

```javascript
const createUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const user = await User.create({
      name,
      email,
      password
    });

    res.status(201).json({
      success: true,
      message: "User created successfully",
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
```

### MongoDB / Mongoose
- Use normal, readable Mongoose models.
- Keep schemas simple and use meaningful field names.
- Prefer `find()`, `findOne()`, `findById()`, `populate()`, `sort()`, `skip()`, and `limit()` when they solve the requirement.
- Do not use aggregation pipelines when a simpler query is sufficient.
- Add indexes when they are useful for actual query patterns or uniqueness requirements.

### Authentication and Authorization
- Keep JWT authentication simple.
- Generate a JWT after successful login.
- Follow the token storage approach already used by the project.
- Use middleware to authenticate protected routes.
- Use a separate, simple role-checking middleware when role-based access is required.
- Never store plain-text passwords; hash passwords before saving.
- Do not expose password hashes in API responses.

### Validation
- Start with straightforward required-field checks.
- Add format and business-rule validation where needed.
- Do not add a validation library unless it is requested or clearly justified.

Example:

```javascript
if (!email || !password) {
  return res.status(400).json({
    success: false,
    message: "Email and password are required"
  });
}
```

### Error Handling and Responses
- Use `try/catch` inside controllers.
- Return clear and consistent JSON responses.
- Do not add a complicated global error-handling system unless requested.

Success example:

```javascript
{
  success: true,
  message: "User created successfully",
  user
}
```

Error example:

```javascript
{
  success: false,
  message: "Something went wrong"
}
```

Use suitable HTTP status codes, such as `200`, `201`, `400`, `401`, `403`, `404`, and `500`.

### Naming
Prefer clear names such as:

- `createLead`
- `getLeads`
- `getLeadById`
- `updateLead`
- `deleteLead`

Avoid confusing abbreviations.

---

## Project Change Rules

Before changing code:

1. Inspect the existing project structure.
2. Read the relevant files and understand how they work.
3. Follow the existing naming, import, response, and error-handling styles.
4. Reuse existing components, utilities, and middleware where possible.
5. Identify the files that need to change.
6. For a major change, explain what will change, which files are affected, how the request will flow, and why the change is needed.
7. Do not rewrite working code unnecessarily.
8. Do not change unrelated routes, APIs, dependencies, or folder structures.
9. Do not claim a feature is complete unless it has been implemented and checked.

The existing project style has priority over an agent's default coding style.

## Learning and Explanation Rules

This project is being used to learn backend development.

After implementing a new backend feature, explain it in simple language:

1. Route: which URL and HTTP method are used?
2. Controller: which function handles the request?
3. Middleware: does authentication or role checking run?
4. Model: which Mongoose model is used?
5. Database operation: what is created, read, updated, or deleted?
6. Response: what does the API return?

Show the complete request flow with a small example.

Use simple English or Hinglish when explaining, unless another language is requested.

## Dependency Rules
- Do not install a package just because it is familiar or convenient.
- First check whether the project already has a suitable package.
- Explain why a new dependency is needed before adding it.
- Do not replace existing libraries without a clear reason.

## Security Basics
- Keep secrets in environment variables.
- Do not commit `.env` files or expose credentials.
- Validate and authorize access to protected resources on the server.
- Do not trust role, owner, or user IDs sent by the client without checking them.
- Prevent users from accessing CRM records they are not permitted to access.
- Avoid returning sensitive fields in API responses.

## Agent Handoff

Before stopping work or switching to another AI agent:

1. Save all completed code changes.
2. Update `DEVELOPMENT_PROGRESS.md`.
3. List modified and newly created files.
4. Mention completed functionality.
5. Mention remaining tasks.
6. Mention known bugs and unresolved issues.
7. Document important API, schema, or database changes.
8. Provide clear instructions for the next agent.
9. Do not mark unfinished or untested work as complete.
