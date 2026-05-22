# k6 BlazeDemo Load Testing Framework

![k6](https://img.shields.io/badge/k6-Load_Testing-7D64FF?logo=k6)
![Performance Testing](https://img.shields.io/badge/Testing-Performance-orange)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black)
![Modular Framework](https://img.shields.io/badge/Framework-Modular-blue)
![Data Driven](https://img.shields.io/badge/Testing-Data_Driven-success)
![Custom Metrics](https://img.shields.io/badge/Metrics-Custom-red)
![Scenario Based](https://img.shields.io/badge/Execution-Scenario_Based-purple)
![CI/CD](https://img.shields.io/badge/CI%2FCD-Ready-2088FF)
![GitHub Actions](https://img.shields.io/badge/CI-GitHub_Actions-2088FF?logo=github-actions)

A professional, modular **k6 load testing framework** built to performance-test the public **BlazeDemo** web application.
This repository demonstrates **real-world load testing practices**, including data-driven testing, custom metrics, reusable utilities, and scenario-based execution.

## Key Highlights

- Performance testing framework built using k6  
- Supports smoke, load, stress, and spike testing scenarios  
- Simulates concurrent virtual users and real-world traffic patterns  
- Custom thresholds and performance assertions implemented  
- Captures response time, throughput, and error-rate metrics  
- HTML report generation for result visualization  
- Reusable and modular test script structure  
- Custom metrics and validation checks included  
- Parameterized configurations for flexible execution  
- Designed to identify bottlenecks and scalability issues  
- Lightweight and maintainable performance testing architecture  
- CI/CD-ready setup for automated performance validation  

*Test execution demo*

![Demo](screenshots/k601.gif)

*Test Reporting showing test results*

![k6 HTML Summary Report](screenshots/k6-summary-report1.png)


---

## 🚀 Project Overview

This project simulates realistic user behavior on the BlazeDemo website, such as:

* Browsing available flights
* Reserving a flight
* Completing a booking flow

It is designed as a **scalable k6 framework**, not a single script, making it suitable for:

* Learning k6 best practices
* Portfolio / interview showcase
* CI/CD performance testing pipelines

---

## 🧱 Tech Stack

* **k6** – Load testing tool
* **JavaScript (ES6 Modules)**
* **JSON-based test data**
* **Custom k6 metrics**

---

## 📂 Project Structure

```
k6-blazedemo-load-testing/
│
├── config/
│   ├── env.js                  # Environment configuration
│   ├── options.js              # Global k6 options
│   └── thresholds.js           # Performance thresholds
│
├── data/
│   └── bookingData.json        # Test data (routes, users)
│
├── flows/
│   └── bookingFlow.js          # End-to-end booking flow
│
├── requests/
│   ├── browseFlights.js        # Browse flights flow
│   └── homepage.js             # Homepage browsing
│
├── scenarios/
│   ├── smoke.js                # Smoke test scenario
│   ├── load.js                 # Load test scenario
│   └── stress.js               # Stress test scenario
│
├── utils/
│   ├── httpClient.js           # HTTP wrapper (get/post)
│   ├── checks.js               # Response validations
│   ├── parser.js               # Correlation helpers
│   ├── metrics.js              # Custom k6 metrics
│   └── summary.js              # Custom summary reports
│
├── tests/
│   └── main.test.js            # Scenario orchestration
│
├── reports/                    # Test reports (HTML / JSON)
│
├── README.md

```
---

## 📊 Key Features

- ✅ Modular test architecture
- ✅ Data-driven testing using `SharedArray`
- ✅ Custom business metrics (flow duration)
- ✅ Scenario-based execution
- ✅ Clean separation of concerns
- ✅ Production-style folder structure

---

## 🧪 Test Scenarios

### Smoke Test
- Validates basic application availability
- Very low load, short duration

### Load Test
- Simulates expected production traffic
- Measures performance under normal conditions

### Stress Test
- Gradually increases load beyond normal limits
- Identifies breaking points and bottlenecks

---

## ⚙️ Configuration

### Environment Config (`config/env.js`)
Manages base URLs and environment-specific values.

### k6 Options (`config/options.js`)
Defines global k6 execution options such as VUs, duration, and executors.

### Thresholds (`config/thresholds.js`)
Defines performance SLAs, for example:
- Response time limits
- Error rate limits
- Business flow duration limits

These configurations are imported and composed inside scenario files.


### 1. Browse Flights
Simulates a user searching for available flights between two cities.

### 2. Booking Flow
Simulates a complete booking journey:
1. Home page
2. Reserve flight
3. Purchase flight
4. Confirmation

---

## 📈 Metrics Collected

- Request success/failure
- Browse flights duration
- Booking flow duration
- HTTP response times

Custom metrics are defined using k6 `Trend`.

---

## ▶️ How to Run

### 1️⃣ Install k6

```bash
brew install k6
````

### 2️⃣ Clone the Repository

```bash
git clone https://github.com/<your-username>/k6-blazedemo-load-testing.git
cd k6-blazedemo-load-testing
```

### 3️⃣ Create Reports Directory (If reports directory already does not exists)

```bash
mkdir -p reports
```

### 4️⃣ Run Load Test

```bash
k6 run tests/main.test.js
```

---

## 📄 Test Reports

The framework supports generating:

* `summary.html`
* `summary.json`

Reports are saved in the `reports/` directory after test execution.

## 📊 Test Report Sample

Below is a sample HTML summary report generated after test execution:

![k6 HTML Summary Report](screenshots/k6-summary-report1.png)
![k6 HTML Summary Report](screenshots/k6-summary-report2.png)
---

## 🧠 Learning Goals Demonstrated

* Writing maintainable k6 test code
* Handling dynamic data & correlation
* Structuring enterprise-style test frameworks
* Measuring business-level performance metrics

---

## 🔮 Future Improvements

* CI/CD integration (GitHub Actions)
* Environment-based configuration
* Arrival-rate executor
* Thresholds per business flow
* Dockerized execution

---

## 🧑‍💻 Author

**Afeef Ahmed**
Software QA Engineer | Performance & Automation Testing

---

## 📜 License

This project is for educational and demonstration purposes.
