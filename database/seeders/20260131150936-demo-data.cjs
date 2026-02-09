"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // 1. Seed Users
    await queryInterface.bulkInsert(
      "users",
      [
        {
          nama: "Administrator",
          email: "admin@example.com",
          password:
            "$2b$10$ZXdhAfdlP2O8lG/SDOZ2AeXHHxjl9fg4qI8Kal5BfSGXuZpCeWrxy",
            // admin556677
          role: "admin",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          nama: "Coordinator",
          email: "coordinator@example.com",
          password:
            "$2b$10$IONOzI/KKghKyCIZyUnMs.pLz3j0S0StOWf1OVH/vj/.gF21gSWV.",
            // cordinator88566
          role: "coordinator",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          nama: "KugaHaruyoshi",
          email: "kuga@example.com",
          password:
            "$2b$10$uT4BDEyRzUCeFK2DHxj0HeecmTyEA4llp129YU1PhYaEzVYZvT5Pe",
            // kuga153284
          role: "user",
          created_at: new Date(),
          updated_at: new Date(),
        },
      ],
      {},
    );

    // 2. Seed Items
    await queryInterface.bulkInsert(
      "items",
      [
        {
          nama_item: "Laptop Asus",
          deskripsi: "Laptop untuk keperluan kantor",
          image_url: "https://via.placeholder.com/300x200?text=Laptop+Asus",
          stok: 5,
          created_by: 1,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          nama_item: "Proyektor Epson",
          deskripsi: "Proyektor untuk presentasi",
          image_url: "https://via.placeholder.com/300x200?text=Proyektor+Epson",
          stok: 3,
          created_by: 1,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          nama_item: "Kamera Canon",
          deskripsi: "Kamera DSLR untuk dokumentasi",
          image_url: "https://via.placeholder.com/300x200?text=Kamera+Canon",
          stok: 2,
          created_by: 1,
          created_at: new Date(),
          updated_at: new Date(),
        },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    // Drop foreign key checks to allow truncation if needed, or just delete in order
    await queryInterface.sequelize.query("SET FOREIGN_KEY_CHECKS = 0");
    await queryInterface.sequelize.query("TRUNCATE TABLE items");
    await queryInterface.sequelize.query("TRUNCATE TABLE users");
    await queryInterface.sequelize.query("SET FOREIGN_KEY_CHECKS = 1");
  },
};
