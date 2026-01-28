# Java-Unreal Hybrid Project

This project demonstrates a hybrid application architecture combining a Java-based server with an Unreal Engine client. The Java server provides backend services, while the Unreal Engine client offers a rich graphical interface.

## Prerequisites

Before you begin, ensure you have the following software installed:

*   **Java Development Kit (JDK):** Version 11 or higher.
*   **Apache Maven:** To build and run the Java server.
*   **Unreal Engine:** To run the client application.

## Getting Started

Follow these instructions to get the project up and running on your local machine.

### 1. Clone the Repository

First, clone the project repository from GitHub:

```bash
git clone <repository-url>
cd <repository-folder>
```

### 2. Run the Java Server

The Java server is a Spring Boot application located in the `java_unreal_hybrid/java_server` directory.

1.  **Navigate to the server directory:**

    ```bash
    cd java_unreal_hybrid/java_server
    ```

2.  **Build the project using Maven:**

    ```bash
    mvn clean install
    ```

3.  **Run the server:**

    ```bash
    mvn spring-boot:run
    ```

    Alternatively, you can run the packaged application:

    ```bash
    java -jar target/java-server-0.0.1-SNAPSHOT.jar
    ```

The server should now be running on `http://localhost:8080`.

### 3. Run the Unreal Engine Client

The Unreal Engine client is located in the `java_unreal_hybrid/unreal_client` directory.

1.  **Open the Unreal Engine project:**
    *   Launch the Unreal Engine editor.
    *   Click on "Browse" and navigate to the `java_unreal_hybrid/unreal_client` directory.
    *   Select the `YourProject.uproject` file to open the project.  *(Note: You may need to rename `YourProject.uproject` to match your project's name)*.

2.  **Compile and Run:**
    *   Once the project is open, click the "Play" button in the editor toolbar to run the client.
    *   If you need to compile the project, you can do so from within the Unreal Editor.

The Unreal client should now be running and will be able to communicate with the Java server.
