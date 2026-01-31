import {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
} from "../services/Item.js";

// GET /items - List all items
const GetAllItems = async (req, res) => {
  try {
    const items = await getAllItems();

    return res.status(200).json({
      success: true,
      data: items,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET /items/:id - Get item by ID
const GetItem = async (req, res) => {
  try {
    const item = await getItemById(req.params.id);

    return res.status(200).json({
      success: true,
      data: item,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

// POST /items - Create item
const CreateItem = async (req, res) => {
  try {
    const { nama_item, deskripsi, image_url, stok } = req.body;

    if (!nama_item) {
      return res.status(400).json({
        success: false,
        message: "Nama item harus diisi",
      });
    }

    const item = await createItem(
      { nama_item, deskripsi, image_url, stok },
      req.user.id,
    );

    return res.status(201).json({
      success: true,
      message: "Item berhasil dibuat",
      data: item,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// PUT /items/:id - Update item
const UpdateItem = async (req, res) => {
  try {
    const item = await updateItem(req.params.id, req.body);

    return res.status(200).json({
      success: true,
      message: "Item berhasil diupdate",
      data: item,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE /items/:id - Delete item
const DeleteItem = async (req, res) => {
  try {
    await deleteItem(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Item berhasil dihapus",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export { GetAllItems, GetItem, CreateItem, UpdateItem, DeleteItem };
