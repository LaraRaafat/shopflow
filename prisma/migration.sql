-- =============================================================
-- AMOON Wholesale Footwear — MySQL Migration
-- Run this on your Hostinger MySQL database
-- =============================================================

CREATE TABLE IF NOT EXISTS `users` (
  `id` VARCHAR(191) NOT NULL,
  `email` VARCHAR(191) NOT NULL UNIQUE,
  `passwordHash` TEXT NOT NULL,
  `role` ENUM('ADMIN','TRADER') NOT NULL DEFAULT 'TRADER',
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` DATETIME(3) NOT NULL,
  PRIMARY KEY (`id`)
) CHARACTER SET utf8mb4;

CREATE TABLE IF NOT EXISTS `tier_configs` (
  `id` VARCHAR(191) NOT NULL,
  `tier` ENUM('SILVER','GOLD','PREMIUM') NOT NULL UNIQUE,
  `label` VARCHAR(191) NOT NULL,
  `discountPct` DOUBLE NOT NULL DEFAULT 0,
  `minOrderAmount` DOUBLE NOT NULL DEFAULT 0,
  `color` VARCHAR(191) NOT NULL,
  `benefits` LONGTEXT NOT NULL,
  `updatedAt` DATETIME(3) NOT NULL,
  PRIMARY KEY (`id`)
) CHARACTER SET utf8mb4;

CREATE TABLE IF NOT EXISTS `traders` (
  `id` VARCHAR(191) NOT NULL,
  `userId` VARCHAR(191) NOT NULL UNIQUE,
  `fullName` VARCHAR(191) NOT NULL,
  `businessName` VARCHAR(191) NOT NULL,
  `phone` VARCHAR(191) NOT NULL,
  `city` VARCHAR(191) NOT NULL DEFAULT 'Cairo',
  `address` VARCHAR(191),
  `nationalId` VARCHAR(191) UNIQUE,
  `tier` ENUM('SILVER','GOLD','PREMIUM') NOT NULL DEFAULT 'SILVER',
  `status` ENUM('PENDING','APPROVED','REJECTED','SUSPENDED') NOT NULL DEFAULT 'PENDING',
  `discountPct` DOUBLE,
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` DATETIME(3) NOT NULL,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE
) CHARACTER SET utf8mb4;

CREATE TABLE IF NOT EXISTS `trader_notes` (
  `id` VARCHAR(191) NOT NULL,
  `traderId` VARCHAR(191) NOT NULL,
  `note` LONGTEXT NOT NULL,
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  FOREIGN KEY (`traderId`) REFERENCES `traders`(`id`) ON DELETE CASCADE
) CHARACTER SET utf8mb4;

CREATE TABLE IF NOT EXISTS `brands` (
  `id` VARCHAR(191) NOT NULL,
  `name` VARCHAR(191) NOT NULL UNIQUE,
  `slug` VARCHAR(191) NOT NULL UNIQUE,
  `logoUrl` VARCHAR(191),
  `isActive` BOOLEAN NOT NULL DEFAULT true,
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`)
) CHARACTER SET utf8mb4;

CREATE TABLE IF NOT EXISTS `products` (
  `id` VARCHAR(191) NOT NULL,
  `brandId` VARCHAR(191) NOT NULL,
  `name` VARCHAR(191) NOT NULL,
  `nameAr` VARCHAR(191) NOT NULL,
  `model` VARCHAR(191) NOT NULL,
  `sku` VARCHAR(191) NOT NULL UNIQUE,
  `description` LONGTEXT,
  `descriptionAr` LONGTEXT,
  `sizes` LONGTEXT NOT NULL,
  `basePriceEGP` DOUBLE NOT NULL,
  `silverPrice` DOUBLE NOT NULL,
  `goldPrice` DOUBLE NOT NULL,
  `premiumPrice` DOUBLE NOT NULL,
  `pairsPerCarton` INT NOT NULL DEFAULT 12,
  `minCartons` INT NOT NULL DEFAULT 1,
  `stockCartons` INT NOT NULL DEFAULT 0,
  `status` ENUM('AVAILABLE','OUT_OF_STOCK','DISCONTINUED') NOT NULL DEFAULT 'AVAILABLE',
  `isAvailable` BOOLEAN NOT NULL DEFAULT true,
  `imageUrl` VARCHAR(191),
  `images` LONGTEXT,
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` DATETIME(3) NOT NULL,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`brandId`) REFERENCES `brands`(`id`)
) CHARACTER SET utf8mb4;

CREATE TABLE IF NOT EXISTS `shipping_methods` (
  `id` VARCHAR(191) NOT NULL,
  `name` VARCHAR(191) NOT NULL,
  `nameAr` VARCHAR(191) NOT NULL,
  `description` VARCHAR(191),
  `priceEGP` DOUBLE NOT NULL,
  `estimatedDays` VARCHAR(191) NOT NULL,
  `isActive` BOOLEAN NOT NULL DEFAULT true,
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` DATETIME(3) NOT NULL,
  PRIMARY KEY (`id`)
) CHARACTER SET utf8mb4;

CREATE TABLE IF NOT EXISTS `orders` (
  `id` VARCHAR(191) NOT NULL,
  `orderNumber` VARCHAR(191) NOT NULL UNIQUE,
  `traderId` VARCHAR(191) NOT NULL,
  `createdByAdminId` VARCHAR(191),
  `shippingMethodId` VARCHAR(191),
  `shippingAddress` LONGTEXT NOT NULL,
  `subtotal` DOUBLE NOT NULL,
  `shippingCost` DOUBLE NOT NULL DEFAULT 0,
  `discountAmt` DOUBLE NOT NULL DEFAULT 0,
  `totalEGP` DOUBLE NOT NULL,
  `status` ENUM('PENDING','CONFIRMED','PROCESSING','SHIPPED','DELIVERED','CANCELLED') NOT NULL DEFAULT 'PENDING',
  `isAvailable` BOOLEAN NOT NULL DEFAULT true,
  `adminNotes` LONGTEXT,
  `trackingNumber` VARCHAR(191),
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` DATETIME(3) NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `idx_trader` (`traderId`),
  INDEX `idx_status` (`status`),
  INDEX `idx_created` (`createdAt`),
  FOREIGN KEY (`traderId`) REFERENCES `traders`(`id`),
  FOREIGN KEY (`createdByAdminId`) REFERENCES `users`(`id`),
  FOREIGN KEY (`shippingMethodId`) REFERENCES `shipping_methods`(`id`)
) CHARACTER SET utf8mb4;

CREATE TABLE IF NOT EXISTS `order_items` (
  `id` VARCHAR(191) NOT NULL,
  `orderId` VARCHAR(191) NOT NULL,
  `productId` VARCHAR(191) NOT NULL,
  `productName` VARCHAR(191) NOT NULL,
  `brandName` VARCHAR(191) NOT NULL,
  `pricePerCarton` DOUBLE NOT NULL,
  `cartonsQty` INT NOT NULL,
  `subtotal` DOUBLE NOT NULL,
  `sizesBreakdown` LONGTEXT,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`orderId`) REFERENCES `orders`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`productId`) REFERENCES `products`(`id`)
) CHARACTER SET utf8mb4;

CREATE TABLE IF NOT EXISTS `audit_logs` (
  `id` VARCHAR(191) NOT NULL,
  `userId` VARCHAR(191),
  `action` VARCHAR(191) NOT NULL,
  `entityType` VARCHAR(191),
  `entityId` VARCHAR(191),
  `meta` LONGTEXT,
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  INDEX `idx_user` (`userId`),
  INDEX `idx_entity` (`entityType`, `entityId`)
) CHARACTER SET utf8mb4;
