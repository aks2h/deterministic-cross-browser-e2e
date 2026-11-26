cat << 'EOF' > README.md
# Deterministic Cross-Browser End-to-End Test Automation
**IV B.Tech Engineering Capstone Project — Batch 53 (Usecase CLOUD-05)**  
**Domain:** Cloud & Edge Computing | **Guide:** KVD Kiran

## Overview
This framework eliminates end-to-end (E2E) test flakiness across **Chromium, Firefox, and WebKit** on dynamic Single-Page Applications (SwiftBus Ticket Booking SPA) under simulated network latency (`200 ms` to `1500 ms`) using:
- **Event-Driven Synchronization & Web-First Assertions** (eliminating brittle `sleep()` delays)
- **Stable `data-testid` Locators** (decoupling test selectors from dynamic CSS/DOM updates)
- **Isolated Browser Contexts** (preventing cross-test session and state leakage)
- **Docker Containerization & GitHub Actions CI/CD** (reproducible execution and automated `npm audit` DevSecOps checks)

## Cross-Browser Benchmark Results (SwiftBus Ticket Booking Suite)
| Browser Engine | Test 1 (Route Search) | Test 2 (Seat Selection) | Test 3 (Booking & PNR) | Test 4 (Context Isolation) | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Chromium** | `361 ms` | `414 ms` | `581 ms` | `75 ms` | **100% Pass & Fastest** |
| **WebKit** | `2.2 s` | `1.8 s` | `1.8 s` | `2.7 s` | Slower / Timeout-Prone |
| **Firefox** | `2.4 s` | `2.2 s` | `2.1 s` | `3.0 s` | Slowest / Timeout-Prone |

## How to Run Locally with Docker
```bash
# 1. Build the containerized framework
docker build -t deterministic-e2e .

# 2. Execute cross-browser test suite and export HTML report
docker run --rm --init --ipc=host -v "$(pwd)/playwright-report:/app/playwright-report" deterministic-e2e npx playwright test tests/deterministic.spec.js

# 3. View interactive Playwright HTML report
npx playwright show-report --port 8930
