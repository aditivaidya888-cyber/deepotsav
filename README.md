# Deepotsav

Deepotsav is a festive Diwali greeting web application built with Spring Boot and Thymeleaf. It presents Sanskrit and English wishes, a traditional diya, a Diwali shloka, and an animated fireworks display.

## Features

- Animated fireworks canvas
- Sanskrit and English Diwali wishes
- Traditional diya and festival-themed design
- Responsive, mobile-friendly layout
- Share-wishes button
- Thymeleaf-rendered greeting content

## Technology Stack

- Java 25
- Spring Boot 4.1.2
- Spring MVC
- Thymeleaf
- HTML, CSS, and JavaScript
- Maven
- WAR deployment

## Getting Started

### Prerequisites

- JDK 25
- Maven 3.9 or newer, or use the included Maven Wrapper

### Run locally

From the project directory:

```bash
./mvnw spring-boot:run
```

On Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

Open:

```text
http://localhost:8080/deepotsav/
```

The application uses `/deepotsav` as its servlet context path.

## Build

Build the application with Maven:

```bash
./mvnw clean package
```

The generated WAR file will be available at:

```text
target/deepotsav.war
```

## Run Tests

```bash
./mvnw test
```

## Project Structure

```text
src/main/java/
  Application and web controller source files
src/main/resources/
  application.properties
  static/css/style.css
  static/js/fireworks.js
  templates/index.html
src/test/java/
  Application tests
```
