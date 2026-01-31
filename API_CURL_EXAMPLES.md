    # API Curl Examples

    This document contains curl examples for all available API endpoints.

    ## Base URL

    ```bash
    BASE_URL="http://localhost:3000"
    ```

    ---

    ## 🏠 Health Check

    ```bash
    # Health Check / API Info
    curl -X GET "$BASE_URL/"
    ```

    ---

    ## 🔐 Auth Endpoints (`/auth`)

    ### Login

    ```bash
    curl -X POST "$BASE_URL/auth/login" \
    -H "Content-Type: application/json" \
    -d '{
        "email": "admin@example.com",
        "password": "password123"
    }'
    ```

    ### Register

    ```bash
    curl -X POST "$BASE_URL/auth/register" \
    -H "Content-Type: application/json" \
    -d '{
        "nama": "John Doe",
        "email": "john@example.com",
        "password": "password123",
        "role": "user"
    }'
    ```

    ### Get Profile (requires authentication)

    ```bash
    curl -X GET "$BASE_URL/auth/profile" \
    -H "Authorization: Bearer YOUR_JWT_TOKEN"
    ```

    ---

    ## 👥 User Endpoints (`/users`) - Admin Only

    ### Get All Users

    ```bash
    curl -X GET "$BASE_URL/users" \
    -H "Authorization: Bearer YOUR_ADMIN_JWT_TOKEN"
    ```

    ### Get User by ID

    ```bash
    curl -X GET "$BASE_URL/users/1" \
    -H "Authorization: Bearer YOUR_ADMIN_JWT_TOKEN"
    ```

    ### Create User

    ```bash
    curl -X POST "$BASE_URL/users" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer YOUR_ADMIN_JWT_TOKEN" \
    -d '{
        "nama": "New User",
        "email": "newuser@example.com",
        "password": "password123",
        "role": "user"
    }'
    ```

    ### Update User

    ```bash
    curl -X PUT "$BASE_URL/users/1" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer YOUR_ADMIN_JWT_TOKEN" \
    -d '{
        "nama": "Updated Name",
        "email": "updated@example.com",
        "role": "coordinator"
    }'
    ```

    ### Delete User

    ```bash
    curl -X DELETE "$BASE_URL/users/1" \
    -H "Authorization: Bearer YOUR_ADMIN_JWT_TOKEN"
    ```

    ---

    ## 📦 Item Endpoints (`/items`)

    ### Get All Items (Public)

    ```bash
    curl -X GET "$BASE_URL/items"
    ```

    ### Get Item by ID (Public)

    ```bash
    curl -X GET "$BASE_URL/items/1"
    ```

    ### Create Item (Admin/Coordinator only)

    ```bash
    curl -X POST "$BASE_URL/items" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer YOUR_JWT_TOKEN" \
    -d '{
        "nama_item": "Laptop",
        "deskripsi": "Dell XPS 15",
        "stok": 10,
        "image_url": "http://example.com/laptop.jpg"
    }'
    ```

    ### Update Item (Admin/Coordinator only)

    ```bash
    curl -X PUT "$BASE_URL/items/1" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer YOUR_JWT_TOKEN" \
    -d '{
        "nama_item": "Laptop Updated",
        "deskripsi": "Dell XPS 15 Updated",
        "stok": 15,
        "image_url": "http://example.com/laptop_updated.jpg"
    }'
    ```

    ### Delete Item (Admin/Coordinator only)

    ```bash
    curl -X DELETE "$BASE_URL/items/1" \
    -H "Authorization: Bearer YOUR_JWT_TOKEN"
    ```

    ---

    ## 📋 Borrowing Endpoints (`/borrowings`) - All Require Authentication

    ### Get All Borrowings

    ```bash
    curl -X GET "$BASE_URL/borrowings" \
    -H "Authorization: Bearer YOUR_JWT_TOKEN"
    ```

    ### Get Borrowing by ID

    ```bash
    curl -X GET "$BASE_URL/borrowings/1" \
    -H "Authorization: Bearer YOUR_JWT_TOKEN"
    ```

    ### Create Borrowing

    ```bash
    curl -X POST "$BASE_URL/borrowings" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer YOUR_JWT_TOKEN" \
    -d '{
        "item_id": 1,
        "jumlah": 2,
        "tanggal_pinjam": "2026-01-31",
        "notes": "Project presentation"
    }'
    ```

    ### Update Borrowing

    ```bash
    curl -X PUT "$BASE_URL/borrowings/1" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer YOUR_JWT_TOKEN" \
    -d '{
        "jumlah": 3,
        "notes": "Updated notes"
    }'
    ```

    ### Delete Borrowing

    ```bash
    curl -X DELETE "$BASE_URL/borrowings/1" \
    -H "Authorization: Bearer YOUR_JWT_TOKEN"
    ```

    ### Approve Borrowing (Admin/Coordinator only)

    ```bash
    curl -X POST "$BASE_URL/borrowings/1/approve" \
    -H "Authorization: Bearer YOUR_JWT_TOKEN"
    ```

    ### Reject Borrowing (Admin/Coordinator only)

    ```bash
    curl -X POST "$BASE_URL/borrowings/1/reject" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer YOUR_JWT_TOKEN" \
    -d '{
        "notes": "Item not available"
    }'
    ```

    ### Return Item (User)

    ```bash
    curl -X POST "$BASE_URL/borrowings/1/return" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer YOUR_JWT_TOKEN" \
    -d '{
        "notes": "Returning item because project is finished"
    }'
    ```

    ### Approve Return (Admin/Coordinator only)

    ```bash
    curl -X POST "$BASE_URL/borrowings/1/approve-return" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer YOUR_JWT_TOKEN" \
    -d '{
        "notes": "Item received in good condition"
    }'
    ```

    ---

    ## 📝 Quick Reference Table

    | Endpoint                         | Method         | Auth Required | Role              |
    | -------------------------------- | -------------- | ------------- | ----------------- |
    | `/`                              | GET            | ❌            | -                 |
    | `/auth/login`                    | POST           | ❌            | -                 |
    | `/auth/register`                 | POST           | ❌            | -                 |
    | `/auth/profile`                  | GET            | ✅            | Any               |
    | `/users`                         | GET/POST       | ✅            | Admin             |
    | `/users/:id`                     | GET/PUT/DELETE | ✅            | Admin             |
    | `/items`                         | GET            | ❌            | -                 |
    | `/items/:id`                     | GET            | ❌            | -                 |
    | `/items`                         | POST           | ✅            | Admin/Coordinator |
    | `/items/:id`                     | PUT/DELETE     | ✅            | Admin/Coordinator |
    | `/borrowings`                    | GET/POST       | ✅            | Any               |
    | `/borrowings/:id`                | GET/PUT/DELETE | ✅            | Any               |
    | `/borrowings/:id/approve`        | POST           | ✅            | Admin/Coordinator |
    | `/borrowings/:id/reject`         | POST           | ✅            | Admin/Coordinator |
    | `/borrowings/:id/return`         | POST           | ✅            | Any               |
    | `/borrowings/:id/approve-return` | POST           | ✅            | Admin/Coordinator |

    ---

    ## 💡 Notes

    - Replace `YOUR_JWT_TOKEN` with the actual token received from the `/auth/login` endpoint.
    - Replace `YOUR_ADMIN_JWT_TOKEN` with a token from an admin user.
    - Replace `:id` or `1` with the actual ID of the resource.
    - The `BASE_URL` assumes the server is running on `localhost:3000`. Update as needed.
