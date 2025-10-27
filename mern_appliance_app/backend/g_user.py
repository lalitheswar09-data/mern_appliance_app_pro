import requests

url = "http://localhost:5000/api/auth/register"
data = {
    "username": "admin",
    "password": "admin123"
}

response = requests.post(url, json=data)  # automatically sets Content-Type to application/json

if response.status_code == 200:
    print("User registered successfully:", response.json())
else:
    print("Error:", response.status_code, response.json())