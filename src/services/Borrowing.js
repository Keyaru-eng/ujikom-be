import db from "../config/db.js";

// Get all borrowings (filtered by role)
const getAllBorrowings = async (userId, role) => {
  let query = `
        SELECT b.*, 
               u.nama as user_name, u.email as user_email,
               i.nama_item, i.image_url,
               a.nama as approved_by_name,
               r.nama as return_approved_by_name
        FROM borrowings b
        LEFT JOIN users u ON b.user_id = u.id
        LEFT JOIN items i ON b.item_id = i.id
        LEFT JOIN users a ON b.approved_by = a.id
        LEFT JOIN users r ON b.return_approved_by = r.id
    `;

  const params = [];

  // Users can only see their own borrowings
  if (role === "user") {
    query += " WHERE b.user_id = ?";
    params.push(userId);
  }

  query += " ORDER BY b.id DESC";

  const [borrowings] = await db.query(query, params);
  return borrowings;
};

// Get borrowing by ID
const getBorrowingById = async (id) => {
  const [borrowings] = await db.query(
    `
        SELECT b.*, 
               u.nama as user_name, u.email as user_email,
               i.nama_item, i.image_url, i.stok as item_stok,
               a.nama as approved_by_name,
               r.nama as return_approved_by_name
        FROM borrowings b
        LEFT JOIN users u ON b.user_id = u.id
        LEFT JOIN items i ON b.item_id = i.id
        LEFT JOIN users a ON b.approved_by = a.id
        LEFT JOIN users r ON b.return_approved_by = r.id
        WHERE b.id = ?
    `,
    [id],
  );

  if (borrowings.length === 0) {
    throw new Error("Peminjaman tidak ditemukan");
  }

  return borrowings[0];
};

// Create borrowing
const createBorrowing = async (borrowingData, userId) => {
  const { item_id, jumlah = 1, tanggal_pinjam, notes } = borrowingData;

  // Check if item exists and has enough stock
  const [items] = await db.query("SELECT id, stok FROM items WHERE id = ?", [
    item_id,
  ]);

  if (items.length === 0) {
    throw new Error("Item tidak ditemukan");
  }

  if (items[0].stok < jumlah) {
    throw new Error(`Stok tidak mencukupi. Tersedia: ${items[0].stok}`);
  }

  const [result] = await db.query(
    "INSERT INTO borrowings (user_id, item_id, jumlah, tanggal_pinjam, notes, status) VALUES (?, ?, ?, ?, ?, ?)",
    [userId, item_id, jumlah, tanggal_pinjam, notes, "pending"],
  );

  return await getBorrowingById(result.insertId);
};

// Update borrowing
const updateBorrowing = async (id, borrowingData, userId, role) => {
  const borrowing = await getBorrowingById(id);

  // Only owner can update, and only if status is pending
  if (role === "user" && borrowing.user_id !== userId) {
    throw new Error("Anda tidak memiliki akses untuk mengubah peminjaman ini");
  }

  if (borrowing.status !== "pending") {
    throw new Error(
      "Peminjaman tidak dapat diubah karena bukan status pending",
    );
  }

  const { jumlah, tanggal_pinjam, notes } = borrowingData;

  // Build update query
  const updates = [];
  const values = [];

  if (jumlah !== undefined) {
    // Check stock
    const [items] = await db.query("SELECT stok FROM items WHERE id = ?", [
      borrowing.item_id,
    ]);
    if (items[0].stok < jumlah) {
      throw new Error(`Stok tidak mencukupi. Tersedia: ${items[0].stok}`);
    }
    updates.push("jumlah = ?");
    values.push(jumlah);
  }
  if (tanggal_pinjam !== undefined) {
    updates.push("tanggal_pinjam = ?");
    values.push(tanggal_pinjam);
  }
  if (notes !== undefined) {
    updates.push("notes = ?");
    values.push(notes);
  }

  if (updates.length === 0) {
    throw new Error("Tidak ada data yang diupdate");
  }

  values.push(id);

  await db.query(
    `UPDATE borrowings SET ${updates.join(", ")} WHERE id = ?`,
    values,
  );

  return await getBorrowingById(id);
};

// Delete borrowing
const deleteBorrowing = async (id, userId, role) => {
  const borrowing = await getBorrowingById(id);

  // Only owner or admin can delete
  if (role === "user" && borrowing.user_id !== userId) {
    throw new Error("Anda tidak memiliki akses untuk menghapus peminjaman ini");
  }

  // Can only delete pending borrowings
  if (borrowing.status !== "pending" && role !== "admin") {
    throw new Error(
      "Peminjaman tidak dapat dihapus karena bukan status pending",
    );
  }

  await db.query("DELETE FROM borrowings WHERE id = ?", [id]);

  return { id };
};

// Approve borrowing (Admin/Coordinator)
const approveBorrowing = async (id, approverId) => {
  const borrowing = await getBorrowingById(id);

  if (borrowing.status !== "pending") {
    throw new Error("Peminjaman tidak dalam status pending");
  }

  // Check stock
  const [items] = await db.query("SELECT stok FROM items WHERE id = ?", [
    borrowing.item_id,
  ]);
  if (items[0].stok < borrowing.jumlah) {
    throw new Error(`Stok tidak mencukupi. Tersedia: ${items[0].stok}`);
  }

  // Update borrowing status
  await db.query(
    "UPDATE borrowings SET status = ?, approved_by = ?, approved_at = NOW() WHERE id = ?",
    ["borrowed", approverId, id],
  );

  // Reduce stock
  await db.query("UPDATE items SET stok = stok - ? WHERE id = ?", [
    borrowing.jumlah,
    borrowing.item_id,
  ]);

  return await getBorrowingById(id);
};

// Reject borrowing (Admin/Coordinator)
const rejectBorrowing = async (id, approverId, notes) => {
  const borrowing = await getBorrowingById(id);

  if (borrowing.status !== "pending") {
    throw new Error("Peminjaman tidak dalam status pending");
  }

  await db.query(
    'UPDATE borrowings SET status = ?, approved_by = ?, approved_at = NOW(), notes = CONCAT(IFNULL(notes, ""), ?) WHERE id = ?',
    ["rejected", approverId, notes ? `\nRejection: ${notes}` : "", id],
  );

  return await getBorrowingById(id);
};

// Return item (User)
const returnItem = async (id, userId, notes) => {
  const borrowing = await getBorrowingById(id);

  if (borrowing.user_id !== userId) {
    throw new Error("Anda tidak memiliki akses untuk peminjaman ini");
  }

  if (borrowing.status !== "borrowed") {
    throw new Error("Peminjaman tidak dalam status borrowed");
  }

  await db.query(
    "UPDATE borrowings SET status = ?, tanggal_kembali = CURDATE(), notes = CONCAT(IFNULL(notes, ''), ?) WHERE id = ?",
    ["return_pending", notes ? `\nReturn Notes: ${notes}` : "", id],
  );

  return await getBorrowingById(id);
};

// Approve return (Admin only)
const approveReturn = async (id, approverId, notes) => {
  const borrowing = await getBorrowingById(id);

  if (borrowing.status !== "return_pending") {
    throw new Error("Peminjaman tidak dalam status return_pending");
  }

  // Update borrowing status
  await db.query(
    "UPDATE borrowings SET status = ?, returned_at = NOW(), return_approved_by = ?, return_notes = ? WHERE id = ?",
    ["returned", approverId, notes, id],
  );

  // Restore stock
  await db.query("UPDATE items SET stok = stok + ? WHERE id = ?", [
    borrowing.jumlah,
    borrowing.item_id,
  ]);

  return await getBorrowingById(id);
};

export {
  getAllBorrowings,
  getBorrowingById,
  createBorrowing,
  updateBorrowing,
  deleteBorrowing,
  approveBorrowing,
  rejectBorrowing,
  returnItem,
  approveReturn,
};
