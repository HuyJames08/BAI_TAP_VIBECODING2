import requests
import json

users = [
    ('admin', 'Admin'),
    ('SV001', 'Student'),
    ('thuthu', 'Librarian'),
]

print("Testing Login Endpoints:\n")
for username, label in users:
    try:
        r = requests.post('http://localhost:8000/login', json={
            'username': username,
            'password': '123456'
        }, timeout=2)
        
        if r.status_code == 200:
            data = r.json()
            print(f"✅ {label:12} {data['user']['fullname']}")
        else:
            print(f"❌ {label:12} Status {r.status_code}")
    except Exception as e:
        print(f"❌ {label:12} Error: {str(e)[:30]}")

print("\n" + "="*50)
print("Testing API Endpoints:")

try:
    # Test books endpoint
    r = requests.get('http://localhost:8000/book-titles')
    print(f"✅ GET /book-titles: {len(r.json()) if r.status_code == 200 else 'Failed'} books")
except:
    print("❌ GET /book-titles: Failed")

try:
    # Test borrows endpoint
    r = requests.get('http://localhost:8000/borrows')
    print(f"✅ GET /borrows: {len(r.json()) if r.status_code == 200 else 'Failed'} borrows")
except:
    print("❌ GET /borrows: Failed")

try:
    # Test readers endpoint
    r = requests.get('http://localhost:8000/readers')
    print(f"✅ GET /readers: {len(r.json()) if r.status_code == 200 else 'Failed'} readers")
except:
    print("❌ GET /readers: Failed")
