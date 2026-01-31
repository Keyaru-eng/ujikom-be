import {
  getAllBorrowings,
  getBorrowingById,
  createBorrowing,
  updateBorrowing,
  deleteBorrowing,
  approveBorrowing,
  rejectBorrowing,
  returnItem,
  approveReturn,
} from "../services/Borrowing.js";

// GET /borrowings - List all borrowings
const GetAllBorrowings = async (req, res) => {
  try {
    const borrowings = await getAllBorrowings(req.user.id, req.user.role);

    return res.status(200).json({
      success: true,
      data: borrowings,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET /borrowings/:id - Get borrowing by ID
const GetBorrowing = async (req, res) => {
  try {
    const borrowing = await getBorrowingById(req.params.id);

    // Users can only see their own borrowings
    if (req.user.role === "user" && borrowing.user_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Anda tidak memiliki akses untuk peminjaman ini",
      });
    }

    return res.status(200).json({
      success: true,
      data: borrowing,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

// POST /borrowings - Create borrowing
const CreateBorrowing = async (req, res) => {
  try {
    const { item_id, jumlah, tanggal_pinjam, notes } = req.body;

    if (!item_id || !tanggal_pinjam) {
      return res.status(400).json({
        success: false,
        message: "Item ID dan tanggal pinjam harus diisi",
      });
    }

    const borrowing = await createBorrowing(
      { item_id, jumlah, tanggal_pinjam, notes },
      req.user.id,
    );

    return res.status(201).json({
      success: true,
      message: "Peminjaman berhasil dibuat, menunggu persetujuan",
      data: borrowing,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// PUT /borrowings/:id - Update borrowing
const UpdateBorrowing = async (req, res) => {
  try {
    const borrowing = await updateBorrowing(
      req.params.id,
      req.body,
      req.user.id,
      req.user.role,
    );

    return res.status(200).json({
      success: true,
      message: "Peminjaman berhasil diupdate",
      data: borrowing,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE /borrowings/:id - Delete borrowing
const DeleteBorrowing = async (req, res) => {
  try {
    await deleteBorrowing(req.params.id, req.user.id, req.user.role);

    return res.status(200).json({
      success: true,
      message: "Peminjaman berhasil dihapus",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// POST /borrowings/:id/approve - Approve borrowing
const ApproveBorrowing = async (req, res) => {
  try {
    const borrowing = await approveBorrowing(req.params.id, req.user.id);

    return res.status(200).json({
      success: true,
      message: "Peminjaman berhasil disetujui",
      data: borrowing,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// POST /borrowings/:id/reject - Reject borrowing
const RejectBorrowing = async (req, res) => {
  try {
    const { notes } = req.body;
    const borrowing = await rejectBorrowing(req.params.id, req.user.id, notes);

    return res.status(200).json({
      success: true,
      message: "Peminjaman ditolak",
      data: borrowing,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// POST /borrowings/:id/return - Return item
const ReturnItem = async (req, res) => {
  try {
    const { notes } = req.body;
    const borrowing = await returnItem(req.params.id, req.user.id, notes);

    return res.status(200).json({
      success: true,
      message: "Proses pengembalian berhasil, menunggu persetujuan",
      data: borrowing,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// POST /borrowings/:id/approve-return - Approve return
const ApproveReturn = async (req, res) => {
  try {
    const { notes } = req.body;
    const borrowing = await approveReturn(req.params.id, req.user.id, notes);

    return res.status(200).json({
      success: true,
      message: "Pengembalian berhasil dikonfirmasi",
      data: borrowing,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export {
  GetAllBorrowings,
  GetBorrowing,
  CreateBorrowing,
  UpdateBorrowing,
  DeleteBorrowing,
  ApproveBorrowing,
  RejectBorrowing,
  ReturnItem,
  ApproveReturn,
};
