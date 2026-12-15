# TeleHome — प्रारंभिक संरचना

## Repository branches
- `main`: स्थिर शाखा; बिना स्पष्ट अनुमति बदलाव/merge नहीं।
- `updated`: मुख्य विकास शाखा।
- `test`: परीक्षण के लिए।

## वर्तमान directory layout
- `www/`: Capacitor Android ऐप का प्रस्तावित web root।
- `www/customer/`: ग्राहक UI।
- `www/agent/`: एजेंट UI।
- `www/shared/`: साझा CSS और JavaScript।
- `admin/`: अलग web admin dashboard।
- `docs/`: तकनीकी दस्तावेज़।

## शुरुआती सेवाएँ
MNP/SIM port-in, नया SIM, SIM replacement, prepaid recharge और telecom assistance। शुरुआत में Jio, Airtel, Vi और BSNL के लिए UI संरचना रखी गई है।

## महत्वपूर्ण सीमाएँ
यह commit केवल frontend skeleton बनाता है। इसमें अभी login, database, live GPS, push notification, request dispatch, payments, operator API या KYC integration नहीं है। कोई भी SIM/MNP/KYC कार्य संबंधित ऑपरेटर के अधिकृत workflow और लागू नियमों के अनुसार ही होगा।

## अगला तकनीकी चरण
1. Firebase project और सुरक्षित environment configuration तय करना।
2. Authentication और role-based access बनाना।
3. Firestore data model तथा Cloud Functions में atomic request assignment।
4. Agent verification, service area और location permissions।
5. Offline request queue तथा network उपलब्ध होने पर sync।
6. Admin authentication, audit logs और privacy controls।
