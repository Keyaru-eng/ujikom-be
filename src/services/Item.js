import db from "../config/db.js";

// Get all items
const getAllItems = async () => {
  const [items] = await db.query(`
        SELECT i.*, u.nama as creator_name 
        FROM items i 
        LEFT JOIN users u ON i.created_by = u.id 
        ORDER BY i.id DESC
    `);
  return items;
};

// Get item by ID
const getItemById = async (id) => {
  const [items] = await db.query(
    `
        SELECT i.*, u.nama as creator_name 
        FROM items i 
        LEFT JOIN users u ON i.created_by = u.id 
        WHERE i.id = ?
    `,
    [id],
  );

  if (items.length === 0) {
    throw new Error("Item tidak ditemukan");
  }

  return items[0];
};

// Create item
const createItem = async (itemData, createdBy) => {
  const { nama_item, deskripsi, image_url, stok = 0 } = itemData;

  const [result] = await db.query(
    "INSERT INTO items (nama_item, deskripsi, image_url, stok, created_by) VALUES (?, ?, ?, ?, ?)",
    [nama_item, deskripsi, image_url, stok, createdBy],
  );

  return {
    id: result.insertId,
    nama_item,
    deskripsi,
    image_url,
    stok,
    created_by: createdBy,
  };
};

// Update item
const updateItem = async (id, itemData) => {
  const { nama_item, deskripsi, image_url, stok } = itemData;

  // Check if item exists
  const [existingItems] = await db.query("SELECT id FROM items WHERE id = ?", [
    id,
  ]);

  if (existingItems.length === 0) {
    throw new Error("Item tidak ditemukan");
  }

  // Build update query dynamically
  const updates = [];
  const values = [];

  if (nama_item !== undefined) {
    updates.push("nama_item = ?");
    values.push(nama_item);
  }
  if (deskripsi !== undefined) {
    updates.push("deskripsi = ?");
    values.push(deskripsi);
  }
  if (image_url !== undefined) {
    updates.push("image_url = ?");
    values.push(image_url);
  }
  if (stok !== undefined) {
    updates.push("stok = ?");
    values.push(stok);
  }

  if (updates.length === 0) {
    throw new Error("Tidak ada data yang diupdate");
  }

  values.push(id);

  await db.query(`UPDATE items SET ${updates.join(", ")} WHERE id = ?`, values);

  return await getItemById(id);
};

// Delete item
const deleteItem = async (id) => {
  // Check if item exists
  const [existingItems] = await db.query("SELECT id FROM items WHERE id = ?", [
    id,
  ]);

  if (existingItems.length === 0) {
    throw new Error("Item tidak ditemukan");
  }

  await db.query("DELETE FROM items WHERE id = ?", [id]);

  return { id };
};

export { getAllItems, getItemById, createItem, updateItem, deleteItem };
