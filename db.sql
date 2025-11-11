-- MySQL dump 10.13  Distrib 8.0.41, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: membership_db
-- ------------------------------------------------------
-- Server version	9.2.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `_prisma_migrations`
--

DROP TABLE IF EXISTS `_prisma_migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `_prisma_migrations` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `checksum` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `finished_at` datetime(3) DEFAULT NULL,
  `migration_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `logs` text COLLATE utf8mb4_unicode_ci,
  `rolled_back_at` datetime(3) DEFAULT NULL,
  `started_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `applied_steps_count` int unsigned NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `_prisma_migrations`
--

LOCK TABLES `_prisma_migrations` WRITE;
/*!40000 ALTER TABLE `_prisma_migrations` DISABLE KEYS */;
INSERT INTO `_prisma_migrations` VALUES ('6f63d197-d055-4308-a3b9-fff9af4c096e','548bf7b8e37b426ef7ce9f4fb584d5a14b9c5759dc517fcd1e1da30541c8a488','2025-11-06 17:32:10.681','20251106173210_init',NULL,NULL,'2025-11-06 17:32:10.480',1);
/*!40000 ALTER TABLE `_prisma_migrations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `score`
--

DROP TABLE IF EXISTS `score`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `score` (
  `id` int NOT NULL AUTO_INCREMENT,
  `userId` int NOT NULL,
  `value` int NOT NULL,
  `mode` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `Score_userId_fkey` (`userId`),
  CONSTRAINT `Score_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `score`
--

LOCK TABLES `score` WRITE;
/*!40000 ALTER TABLE `score` DISABLE KEYS */;
INSERT INTO `score` VALUES (1,1,1200,'classic','2025-11-06 18:02:34.032');
/*!40000 ALTER TABLE `score` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user`
--

DROP TABLE IF EXISTS `user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user` (
  `id` int NOT NULL AUTO_INCREMENT,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `username` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `User_email_key` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user`
--

LOCK TABLES `user` WRITE;
/*!40000 ALTER TABLE `user` DISABLE KEYS */;
INSERT INTO `user` VALUES (1,'user@example.com','user123','$2b$10$fbDD3ygDeWyJdzdJUbjsAuEN6FYWUl.7TayVZAk6LSfeAGYF16Z0S','2025-11-06 17:45:12.432'),(2,'naz@gmail.com','Naz','$2b$10$nCPVyMK.gGEeVNON5plzdujjxxTHvMByyUsgSqbVoH9DR6z5PKKYC','2025-11-11 10:27:54.025'),(3,'sony@gmail.com','sony','$2b$10$1y.0EmCr.c10cSiHYH0D0eSXscrdikT3yimbHFAuGZuAtS0sYF65u','2025-11-11 11:15:40.119'),(4,'','','$2b$10$kVgDemQnD5ro8D2bPEM5see21ECJ0lQgxZY9a11y9X81XjsTJYwiW','2025-11-11 12:44:08.610'),(5,'parveen@gmail.com','parveen','$2b$10$q.YWsCfwmsKH/mdKveKh3e1jKPXPv2xB71nCoecV2IAzarAC.m4He','2025-11-11 14:49:21.306'),(6,'h@gmail.com','hhh','$2b$10$AKtVkPDNtlR4ZgjqV29kaezWCWSwXDceuXtDDJRzOWi2tKdLFZEri','2025-11-11 14:54:09.265'),(7,'n@gmail.com','nnn','$2b$10$RWABTZWIRWcHbwZ9uBckreU7XkhUInashpDPRhSyILROYxnJVLLq2','2025-11-11 15:02:43.125'),(8,'r@gmail.com','rrr','$2b$10$gI7Tw2/clOmQEkj6P94nCOjQqMEZyfZjNYzbhMFvR0PaWt9.s9qJi','2025-11-11 15:11:33.084'),(9,'z@gmail.com','zzz','$2b$10$sJHr7h6iNjCbxDKPssm0vOeZkUFFO/YauRlVLBN/K.PdDtX0n2hJy','2025-11-11 15:22:25.801'),(10,'g@gmail.com','ggg','$2b$10$2JUcv.cp30payJCds7FhPuPMUJLSQRJpBo46vyIHNcrMexK5ZIv.C','2025-11-11 15:41:06.506'),(11,'s@gmail.com','sss','$2b$10$pz3vT18aXmI96.2wn33UrOLJ1nrqz2RCIQc3F7g0mOyzaLmawYDaW','2025-11-11 15:48:50.189');
/*!40000 ALTER TABLE `user` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-11-11 22:41:01
