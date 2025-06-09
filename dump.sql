/*M!999999\- enable the sandbox mode */ 
-- MariaDB dump 10.19-11.8.2-MariaDB, for osx10.20 (arm64)
--
-- Host: localhost    Database: postBoard
-- ------------------------------------------------------
-- Server version	11.7.2-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*M!100616 SET @OLD_NOTE_VERBOSITY=@@NOTE_VERBOSITY, NOTE_VERBOSITY=0 */;

--
-- Table structure for table `comments`
--

DROP TABLE IF EXISTS `comments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `comments` (
  `commentId` int(11) NOT NULL AUTO_INCREMENT,
  `userId` varchar(50) NOT NULL,
  `content` varchar(500) NOT NULL,
  `postId` int(11) NOT NULL,
  `createdAt` datetime NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`commentId`),
  KEY `userId` (`userId`),
  KEY `postId` (`postId`),
  CONSTRAINT `comments_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`userId`) ON DELETE CASCADE,
  CONSTRAINT `comments_ibfk_2` FOREIGN KEY (`postId`) REFERENCES `posts` (`postId`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `comments`
--

LOCK TABLES `comments` WRITE;
/*!40000 ALTER TABLE `comments` DISABLE KEYS */;
set autocommit=0;
INSERT INTO `comments` VALUES
(1,'test2','댓글 남기기',2,'2025-05-28 14:08:56'),
(2,'test2','댓글 남기기 테스트',53,'2025-05-28 14:15:47'),
(3,'test2','하나 더',53,'2025-05-28 14:15:50'),
(4,'test1','댓글 테스트',23,'2025-05-29 13:47:57'),
(5,'test1','댓글 테스트',53,'2025-05-29 13:48:29'),
(7,'test1','ㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㄱㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁ',53,'2025-05-29 14:23:32');
/*!40000 ALTER TABLE `comments` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Table structure for table `likes`
--

DROP TABLE IF EXISTS `likes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `likes` (
  `postId` int(11) NOT NULL,
  `userId` varchar(50) NOT NULL,
  PRIMARY KEY (`postId`,`userId`),
  KEY `userId` (`userId`),
  CONSTRAINT `likes_ibfk_1` FOREIGN KEY (`postId`) REFERENCES `posts` (`postId`) ON DELETE CASCADE,
  CONSTRAINT `likes_ibfk_2` FOREIGN KEY (`userId`) REFERENCES `users` (`userId`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `likes`
--

LOCK TABLES `likes` WRITE;
/*!40000 ALTER TABLE `likes` DISABLE KEYS */;
set autocommit=0;
INSERT INTO `likes` VALUES
(52,'chae'),
(1,'test2'),
(52,'test2');
/*!40000 ALTER TABLE `likes` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Table structure for table `posts`
--

DROP TABLE IF EXISTS `posts`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `posts` (
  `postId` int(11) NOT NULL AUTO_INCREMENT,
  `userId` varchar(50) NOT NULL,
  `postedAt` datetime NOT NULL DEFAULT current_timestamp(),
  `title` varchar(50) NOT NULL,
  `content` text NOT NULL,
  PRIMARY KEY (`postId`),
  KEY `userId` (`userId`),
  CONSTRAINT `posts_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`userId`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=55 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `posts`
--

LOCK TABLES `posts` WRITE;
/*!40000 ALTER TABLE `posts` DISABLE KEYS */;
set autocommit=0;
INSERT INTO `posts` VALUES
(1,'test1','2025-05-28 14:07:38','테스트 글제목1','테스트 글내용1'),
(2,'test1','2025-05-28 14:07:54','테스트 글제목2','테스트 글내용2'),
(3,'test2','2025-05-28 14:08:46','테스트 글제목3','테스트 글제목3'),
(4,'test2','2025-05-28 14:09:17','테스트 글제목4','테스트 글내용4'),
(5,'test2','2025-05-28 14:09:26','테스트 글제목5','테스트 글내용5'),
(6,'test2','2025-05-28 14:09:37','테스트 글제목6','테스트 글내용6'),
(7,'test2','2025-05-28 14:10:27','테스트 글제목7','테스트 글내용7'),
(8,'test2','2025-05-28 14:10:40','테스트 글제목8','테스트 글내용8'),
(9,'test2','2025-05-28 14:10:50','테스트 글제목9','테스트 글내용9'),
(10,'test2','2025-05-28 14:10:59','테스트 글제목10','테스트 글내용10'),
(11,'test2','2025-05-28 14:11:09','테스트 글제목11','테스트 글내용11'),
(12,'test2','2025-05-28 14:15:20','테스트 글제목12','테스트 글내용12'),
(13,'test1','2025-05-28 14:15:20','테스트 글제목13','테스트 글내용13'),
(14,'test2','2025-05-28 14:15:20','테스트 글제목14','테스트 글내용14'),
(15,'test2','2025-05-28 14:15:20','테스트 글제목15','테스트 글내용15'),
(16,'test1','2025-05-28 14:15:20','테스트 글제목16','테스트 글내용16'),
(17,'test2','2025-05-28 14:15:20','테스트 글제목17','테스트 글내용17'),
(18,'test1','2025-05-28 14:15:20','테스트 글제목18','테스트 글내용18'),
(19,'test1','2025-05-28 14:15:20','테스트 글제목19','테스트 글내용19'),
(20,'test2','2025-05-28 14:15:20','테스트 글제목20','테스트 글내용20'),
(21,'test1','2025-05-28 14:15:20','테스트 글제목21','테스트 글내용21'),
(22,'test1','2025-05-28 14:15:20','테스트 글제목22','테스트 글내용22'),
(23,'test2','2025-05-28 14:15:20','테스트 글제목23','테스트 글내용23'),
(24,'test2','2025-05-28 14:15:20','테스트 글제목24','테스트 글내용24'),
(25,'test1','2025-05-28 14:15:20','테스트 글제목25','테스트 글내용25'),
(26,'test2','2025-05-28 14:15:20','테스트 글제목26','테스트 글내용26'),
(27,'test1','2025-05-28 14:15:20','테스트 글제목27','테스트 글내용27'),
(28,'test2','2025-05-28 14:15:20','테스트 글제목28','테스트 글내용28'),
(29,'test1','2025-05-28 14:15:20','테스트 글제목29','테스트 글내용29'),
(30,'test1','2025-05-28 14:15:20','테스트 글제목30','테스트 글내용30'),
(31,'test2','2025-05-28 14:15:20','테스트 글제목31','테스트 글내용31'),
(32,'test1','2025-05-28 14:15:20','테스트 글제목32','테스트 글내용32'),
(33,'test1','2025-05-28 14:15:20','테스트 글제목33','테스트 글내용33'),
(34,'test2','2025-05-28 14:15:20','테스트 글제목34','테스트 글내용34'),
(35,'test2','2025-05-28 14:15:20','테스트 글제목35','테스트 글내용35'),
(36,'test1','2025-05-28 14:15:20','테스트 글제목36','테스트 글내용36'),
(37,'test2','2025-05-28 14:15:20','테스트 글제목37','테스트 글내용37'),
(38,'test1','2025-05-28 14:15:20','테스트 글제목38','테스트 글내용38'),
(39,'test2','2025-05-28 14:15:20','테스트 글제목39','테스트 글내용39'),
(40,'test1','2025-05-28 14:15:20','테스트 글제목40','테스트 글내용40'),
(41,'test1','2025-05-28 14:15:20','테스트 글제목41','테스트 글내용41'),
(42,'test2','2025-05-28 14:15:20','테스트 글제목42','테스트 글내용42'),
(43,'test1','2025-05-28 14:15:20','테스트 글제목43','테스트 글내용43'),
(44,'test2','2025-05-28 14:15:20','테스트 글제목44','테스트 글내용44'),
(45,'test2','2025-05-28 14:15:20','테스트 글제목45','테스트 글내용45'),
(46,'test1','2025-05-28 14:15:20','테스트 글제목46','테스트 글내용46'),
(47,'test2','2025-05-28 14:15:20','테스트 글제목47','테스트 글내용47'),
(48,'test1','2025-05-28 14:15:20','테스트 글제목48','테스트 글내용48'),
(49,'test1','2025-05-28 14:15:20','테스트 글제목49','테스트 글내용49'),
(50,'test2','2025-05-28 14:15:20','테스트 글제목50','테스트 글내용50'),
(51,'test2','2025-05-28 14:15:20','테스트 글제목51','테스트 글내용51'),
(52,'test1','2025-05-28 14:15:20','테스트 글제목52','테스트 글내용52'),
(53,'test1','2025-05-28 14:15:20','테스트 글제목53','테스트 글내용53');
/*!40000 ALTER TABLE `posts` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `userId` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `name` varchar(50) NOT NULL,
  PRIMARY KEY (`userId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
set autocommit=0;
INSERT INTO `users` VALUES
('chae','$2b$10$1s.ZaUVJE/ksvMRIGzmlh.ztYs/1poPYjA2YTNJMOeJoPlw26cRta','테스트'),
('test1','$2b$10$1HJTuX3fpzzPchnDw4v9SuJr3VGCk9NHSqz3dhokVOU32DXswrEPK','테스트1'),
('test2','$2b$10$DMf30/QGOPs9T2etgVltb.x3rggO1.XSvHIXOeto1S8jYKUmXIZxW','테스트2');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
commit;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*M!100616 SET NOTE_VERBOSITY=@OLD_NOTE_VERBOSITY */;

-- Dump completed on 2025-06-09 22:20:14
