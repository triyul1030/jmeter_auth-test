# JMeter Authentication Load Test

## 📋 Overview
Proyek ini adalah skrip load testing menggunakan **Apache JMeter** untuk menguji performa sistem autentikasi (Auth) dengan fitur:
- Login/Logout
- Register
- 2FA (Two-Factor Authentication)
- CAPTCHA
- Home/Dashboard
- Activate TFA

**JMeter Version**: 5.6.

## 🔧 Prerequisites
1. **Apache JMeter** ≥5.6 (download: [https://jmeter.apache.org/download_jmeter.cgi](https://jmeter.apache.org/download_jmeter.cgi))
2. **Java 8+** (bundled with JMeter)

## 🚀 Setup & Run
1. **Buka JMeter** dan load `CobaAuthTest.jmx` untuk edit/view.
2. **Non-GUI Mode (Recommended untuk load test)**:
   ```bash
   jmeter -n -t CobaAuthTest.jmx -l CobaAuthTest.jtl -e -o reports/
   ```
   - `-n`: Non-GUI
   - `-t`: Test file
   - `-l`: Log results
   - `-e`: Generate report
   - `-o`: Output folder

3. **GUI Mode**:
   - Run `CobaAuthTest.jmx`
   - Adjust threads/ramp-up di Thread Groups
   - Start test → View real-time di listeners

## ⚙️ Test Configuration
| Thread Group | Users | Ramp-up | Iterations |
|--------------|-------|---------|------------|
| Users 50     | 50    | 1s      | 1          |
| Users 500    | 500   | 1s      | 1          |

**Endpoints Tested**:
- GET `/login`, `/login_tfa`, `/register`, `/home`, `/captcha`, `/auth_tfa`, `/logout`, `/activate_tfa`, `/`
- POST `/login_tfa`, `/auth_tfa`, `/verify`, `/register`

**Listeners**: View Results Tree, Summary Report, Aggregate Graph, Graph Results, View Results Table.

## �📊 Test Results Summary
Dari run terakhir (`CobaAuthTest.jtl`):
- **Total Samples**: 81,858
- **Error Rate**: 79.76%
- **Avg Response Time**: 4,451 ms
- **Throughput**: 497 req/s
- **Duration**: ~3 menit

**Base URL**: `http://localhost:3000`

**View Full Report**: Buka `reports/index.html` di browser

### 📈 Key Metrics Table

| Endpoint          | Samples | Errors | Avg Time (ms) | Throughput (req/s) |
|-------------------|---------|--------|---------------|--------------------|
| get login         | 5,550  | 88.6% | 1,836        | 34.3              |
| post register     | 5,550  | 91.8% | 7,566        | 35.7              |
| get home          | 5,550  | 85.0% | 3,871        | 34.0              |
| get /             | 5,550  | 91.9% | 3,824        | 34.3              |
| post login tfa    | 5,550  | 93.2% | 4,325        | 34.6              |
| get login tfa     | 5,550  | 87.4% | 3,145        | 34.1              |
| get captcha       | 5,550  | 83.6% | 2,465        | 34.0              |
| post verify       | 5,550  | 92.0% | 4,296        | 35.2              |
| get logout        | 5,550  | 90.3% | 4,054        | 34.2              |
| get auth 2fa      | 5,550  | 85.0% | 3,959        | 34.1              |
