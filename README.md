# My First Spring Boot Application

This is a simple Spring Boot application ideal for learning the basics of Spring Boot development.

## Project Structure

```
FIRST_SPRING/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/example/demo/
│   │   │       ├── DemoApplication.java       (Main Application Class)
│   │   │       └── HelloController.java       (REST Controller)
│   │   └── resources/
│   │       └── application.properties         (Configuration)
│   └── test/
│       └── java/
│           └── com/example/demo/
│               └── DemoApplicationTests.java  (Test Class)
├── pom.xml                                     (Maven Build File)
├── .gitignore                                  (Git Ignore Rules)
└── README.md                                   (This File)
```

## Prerequisites

- Java 17 or higher
- Maven 3.6.0 or higher
- Git (optional)

## How to Run

### Option 1: Using Maven
```bash
mvn spring-boot:run
```

### Option 2: Build JAR and Run
```bash
mvn clean package
java -jar target/demo-0.0.1-SNAPSHOT.jar
```

### Option 3: Using IDE
- Right-click on `DemoApplication.java`
- Select "Run" or "Run As" → "Java Application"

## API Endpoints

Once the application is running (usually on `http://localhost:8080`), you can test these endpoints:

1. **Welcome Endpoint**
   ```
   GET http://localhost:8080/
   Response: Welcome to Spring Boot! 🚀
   ```

2. **Hello with Parameter**
   ```
   GET http://localhost:8080/hello?name=Pratik
   Response: Hello, Pratik!
   ```

3. **Status Endpoint**
   ```
   GET http://localhost:8080/api/status
   Response: {"status": "Application is running successfully!"}
   ```

## Features Included

- ✅ Spring Boot Web Starter (REST API support)
- ✅ Spring Boot DevTools (Hot reload enabled)
- ✅ Spring Boot Test Starter (Unit testing support)
- ✅ Simple REST Controllers
- ✅ Application Properties Configuration
- ✅ Ready to run immediately

## Next Steps

1. **Add Database Support** - Add Spring Data JPA and your preferred database
2. **Create Services** - Implement service layer for business logic
3. **Add Repositories** - Use Spring Data repositories for data access
4. **Implement Validation** - Add request validation with @Valid annotation
5. **Error Handling** - Implement global exception handlers
6. **Testing** - Write unit and integration tests

## Troubleshooting

### Port Already in Use
If port 8080 is already in use, change it in `application.properties`:
```properties
server.port=8081
```

### Build Issues
```bash
mvn clean install
```

### Dependencies Not Downloading
```bash
mvn dependency:resolve
```

## Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Spring Framework Guide](https://spring.io/guides)
- [Maven Official Documentation](https://maven.apache.org/)

---

**Happy Coding! 🎉**
