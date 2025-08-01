# AWS Infrastructure Auditing Tool

## Project Overview

The AWS Infrastructure Auditing Tool is a web-based internal auditing solution designed for cloud engineers to ensure compliance with AWS best practices during infrastructure launches. It provides a centralized platform to track compliance, manage services, best practices, clients, and environments dynamically, and maintain a comprehensive audit trail. This tool helps teams verify that all best practices are followed before provisioning infrastructure for a client and ensures robust observability and compliance for audits by tracking logs and monitoring configurations.

## Features

*   **Audit Checklist:** A web interface to display AWS service-specific best practices with a tick-box mechanism to mark compliance.
*   **Logs and Monitoring Tracking:** A dedicated section to verify that essential logging and monitoring services are enabled.
*   **Dynamic Configuration (Admin Panel):**
    *   Manually add or remove client names (e.g., PNB, HDFC).
    *   Manually add or remove environment names (SIT, UAT, Pre-Prod, Prod).
    *   Manually add or remove AWS services (initially EC2, VPC, S3).
    *   Manually add or remove best practices for each service.
    *   Manually add or remove logging/monitoring services.
*   **Data Persistence:** All configurations and audit states are saved to a local JSON file (`db.json`) for simplicity, with a clear path for database integration.
*   **Export Functionality:** Export audit checklists and logging/monitoring configurations to CSV for reporting and audit purposes.
*   **Professional UI:** Visually appealing, modern, and intuitive user interface built with React and Tailwind CSS.

## Technical Stack

*   **Frontend:**
    *   **React:** For building the user interface components.
    *   **Tailwind CSS:** For rapid and responsive styling.
    *   **Babel Standalone:** For in-browser JSX compilation (for development simplicity).
    *   **CDN-hosted libraries:** React, ReactDOM, Babel, and Tailwind CSS are loaded via CDN for quick setup.
*   **Backend:**
    *   **Node.js:** JavaScript runtime environment.
    *   **Express.js:** Fast, unopinionated, minimalist web framework for Node.js, used for API development.
    *   **`body-parser`:** Middleware to parse incoming request bodies.
    *   **`cors`:** Middleware to enable Cross-Origin Resource Sharing.
    *   **File System (`fs` module):** Used for reading from and writing to `db.json` for data persistence.
*   **Data Storage:**
    *   **`db.json`:** A simple JSON file acting as a mock database for dynamic data management.

## Setup and Installation

To get this project up and running on your local machine, follow these steps:

### 1. Clone the Repository (Conceptual)

First, you would typically clone the project repository. Since this was built interactively, assume the project structure is already in place:

```bash
# Assuming you have the project structure as created by the agent
# aws_auditing_tool/
# ├── backend/
# └── frontend/
```

### 2. Backend Setup

Navigate to the `backend` directory, install the Node.js dependencies, and start the server.

```bash
cd aws_auditing_tool/backend
npm install
npm start & # Runs the server in the background
```

The backend server will start on `http://localhost:5000`.

### 3. Frontend Setup

The frontend is a static HTML file with embedded React and Tailwind CSS. It can be served using any static file server. A simple way is to use Python's built-in HTTP server.

Navigate to the `frontend` directory:

```bash
cd aws_auditing_tool/frontend
```

Start a simple Python HTTP server:

```bash
python3 -m http.server 8000 & # Runs the server in the background
```

The frontend will be accessible at `http://localhost:8000`.

## Usage

Once both the backend and frontend servers are running:

1.  **Open your web browser** and navigate to `http://localhost:8000`.
2.  **Main Audit Page:**
    *   Select a **Client Name** and **Environment** from the dropdowns.
    *   The page will display AWS services (EC2, VPC, S3 by default) with their respective best practices.
    *   Tick the checkboxes to mark compliance.
    *   Click "Export to CSV" to download a report of the best practices.
3.  **Logs and Monitoring Page:**
    *   Switch to the "Logs and Monitoring" tab.
    *   Tick the checkboxes to indicate enabled logging and monitoring services.
    *   Click "Export to CSV" to download a report of the logging and monitoring configurations.
4.  **Admin Panel:**
    *   Switch to the "Admin" tab.
    *   Here, you can dynamically add or remove:
        *   Clients
        *   Environments
        *   AWS Services
        *   Best Practices (associated with a selected service)
        *   Logging and Monitoring items
    *   Changes made in the Admin panel are saved to `db.json` and reflected immediately across the application.

## Data Persistence

Currently, all application data (clients, environments, services, best practices, logging/monitoring items, and audit trail) is stored in `aws_auditing_tool/backend/data/db.json`. This provides a simple, file-based persistence mechanism suitable for development and demonstration.

## Future Enhancements

*   **Robust Database Integration:** Replace `db.json` with a proper database solution like AWS DynamoDB or RDS for better scalability, performance, and data integrity.
*   **User Authentication and RBAC:** Integrate AWS Cognito or a similar service for secure user authentication and role-based access control to restrict access to the Admin panel.
*   **PDF Export:** Implement PDF generation for audit reports using a library like `jsPDF` for more professional-looking documents.
*   **Improved UI/UX:** Further refine the user interface with more engaging visual elements, animations, and potentially a dedicated dashboard for audit summaries.
*   **Automated Auditing:** Integrate with AWS APIs to automatically check for compliance against best practices where feasible, reducing manual effort.
*   **Version Control for Audits:** Implement a system to track different versions of audit checklists for specific client/environment combinations over time.
*   **Error Handling and Notifications:** Add more robust error handling and user-friendly notifications for API interactions.

## Contributing

Contributions are welcome! If you have suggestions for improvements or new features, please feel free to open an issue or submit a pull request.

## License

This project is open-source and available under the [MIT License](LICENSE).
