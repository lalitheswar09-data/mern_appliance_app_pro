import requests
import random
from datetime import datetime, timedelta

# ===============================
# 1️⃣ Login to get JWT token
# ===============================
LOGIN_URL = "http://localhost:5000/api/auth/login"
USERNAME = "admin"
PASSWORD = "admin123"

login_resp = requests.post(LOGIN_URL, json={"username": USERNAME, "password": PASSWORD})
if login_resp.status_code != 200:
    raise Exception(f"Login failed: {login_resp.text}")

token = login_resp.json()["token"]
headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}

# ===============================
# 2️⃣ Prepare random appliance data
# ===============================
appliance_types = ["TV", "Fridge", "Washing Machine", "AC", "Microwave"]
makes = ["LG", "Samsung", "Sony", "Whirlpool", "Panasonic"]
cities = ["Hyderabad", "Bangalore", "Mumbai", "Delhi", "Chennai"]
showrooms = ["BestBuy", "Reliance Digital", "Croma", "Vijay Sales"]

def random_date(start_year=2022, end_year=2025):
    start = datetime(start_year, 1, 1)
    end = datetime(end_year, 12, 31)
    delta = end - start
    return start + timedelta(days=random.randint(0, delta.days))

def generate_appliance():
    purchase_date = random_date()
    warranty_start = purchase_date
    warranty_end = warranty_start + timedelta(days=365*2)  # 2 years warranty
    return {
        "type": random.choice(appliance_types),
        "serial": f"S-{random.randint(100000,999999)}",
        "make": random.choice(makes),
        "warranty_start": warranty_start.strftime("%Y-%m-%d"),
        "warranty_end": warranty_end.strftime("%Y-%m-%d"),
        "purchase_showroom": random.choice(showrooms),
        "city": random.choice(cities),
        "cost": round(random.uniform(15000, 120000), 2),
        "shipping_cost": round(random.uniform(500, 5000), 2),
        "purchase_date": purchase_date.strftime("%Y-%m-%d")
    }

# ===============================
# 3️⃣ Populate database via API
# ===============================
NUM_RECORDS = 500
API_URL = "http://localhost:5000/api/appliances"

for i in range(NUM_RECORDS):
    data = generate_appliance()
    resp = requests.post(API_URL, headers=headers, json=data)
    if resp.status_code == 201:
        print(f"[{i+1}/{NUM_RECORDS}] Added: {data['serial']}")
    else:
        print(f"[{i+1}/{NUM_RECORDS}] Failed: {resp.status_code} - {resp.text}")

print("✅ Database population complete!")
