# Employee Management System (EMS) - Full Stack Project

## Overview
This project is a full-stack Employee Management System built with:
- Spring Boot (Java backend)
- Spring Data JPA + Hibernate (ORM)
- MySQL (database)
- HTML/CSS/JavaScript (frontend served from Spring Boot static resources)

It supports complete employee CRUD operations with integrated frontend, backend, and database persistence.

---

## Tech Stack
- Java 17+ / 21
- Spring Boot 3.x
- Spring Web
- Spring Data JPA
- MySQL 8.x
- Maven
- HTML/CSS/Vanilla JavaScript

---

## Project Structure
```text
ems_backend/
  pom.xml
  src/main/java/com/employee/ems_backend/
    EmsBackendApplication.java
    controller/EmployeeController.java
    model/Employee.java
    repository/EmployeeRepository.java
    service/EmployeeService.java

  src/main/resources/
    application.properties
    static/
      index.html
      layout.html
      Pages/
      css/
      js/
```

---

## Features Implemented
### Backend
- Layered architecture: `Controller -> Service -> Repository`
- Create employee: `POST /api/employees`
- Get all employees: `GET /api/employees`
- Get employee by id: `GET /api/employees/{id}`
- Update employee: `PUT /api/employees/{id}`
- Delete employee: `DELETE /api/employees/{id}`
- Search endpoint: `GET /api/employees/search` (currently returns full list)

### Frontend
- Login page and dashboard layout
- Dynamic page loading via `layout.js`
- Employee Create page with validations
- Employee Search page with:
  - tabular listing
  - search by name/mobile (frontend filter)
  - delete confirmation modal
  - success toast on delete
  - pagination (10 records per page)
- Employee Edit flow:
  - edit from search page
  - auto-fill create form
  - Save button changes to Update
  - update success toast and redirect

---

## Database Configuration
Configured in `src/main/resources/application.properties`:
- Database: `employee_db`
- Hibernate DDL: `update`
- Server port: `8081`

If needed, update:
- `spring.datasource.url`
- `spring.datasource.username`
- `spring.datasource.password`

---

## How to Run
### 1. Start MySQL
Ensure MySQL is running and credentials in `application.properties` are correct.

### 2. Run Spring Boot
From project root:
```powershell
cd ems_backend
.\mvnw.cmd spring-boot:run
```

### 3. Open in Browser
```text
http://localhost:8081/
```

---

## API Quick Test (Optional)
Create:
```bash
curl -X POST http://localhost:8081/api/employees ^
  -H "Content-Type: application/json" ^
  -d "{\"firstName\":\"John\",\"lastName\":\"Doe\",\"email\":\"john@example.com\",\"mobile\":\"9000012345\",\"dob\":\"1999-01-01\",\"gender\":\"Male\",\"address\":\"Hyd\",\"country\":\"India\",\"city\":\"Pune\",\"skills\":[\"AWS\"]}"
```

Get all:
```bash
curl http://localhost:8081/api/employees
```

Update:
```bash
curl -X PUT http://localhost:8081/api/employees/1 ^
  -H "Content-Type: application/json" ^
  -d "{\"firstName\":\"JohnUpdated\",\"lastName\":\"Doe\",\"email\":\"johnu@example.com\",\"mobile\":\"9000012345\",\"dob\":\"1999-01-01\",\"gender\":\"Male\",\"address\":\"Hyd\",\"country\":\"India\",\"city\":\"Mumbai\",\"skills\":[\"DevOps\"]}"
```

Delete:
```bash
curl -X DELETE http://localhost:8081/api/employees/1
```

---

## Important Frontend Files
- Login: `src/main/resources/static/index.html`
- Dashboard shell: `src/main/resources/static/layout.html`
- Create page: `src/main/resources/static/Pages/Employee/employeecreate.html`
- Search page: `src/main/resources/static/Pages/Employee/employeesearch.html`
- Create logic: `src/main/resources/static/js/employeecreate.js`
- Search logic: `src/main/resources/static/js/employeesearch.js`
- Layout/page title logic: `src/main/resources/static/js/layout.js`

---

## Troubleshooting
### Port already in use
If startup fails with:
`Web server failed to start. Port 8081 was already in use`

Find and stop process on 8081:
```powershell
Get-NetTCPConnection -LocalPort 8081 -State Listen
Stop-Process -Id <PID> -Force
```

### CSS/JS changes not reflecting
- Hard refresh browser: `Ctrl+F5`
- Clear cache for the site

### Database not updating
- Confirm MySQL is running
- Verify DB credentials in `application.properties`
- Check Spring Boot logs for SQL exceptions

---

## Future Improvements
- Add DTOs and validation annotations (`@Valid`)
- Add global exception handling (`@ControllerAdvice`)
- Add backend pagination/filtering with query params
- Add unit and integration tests
- Move secrets to environment variables
